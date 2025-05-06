import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    if (!body || !body.file || !body.email || !body.documentType) {
      return createError({
        statusCode: 400,
        statusMessage: "Missing required fields: file, email, and documentType"
      });
    }
    
    const { file, email, documentType } = body;
    const config = useRuntimeConfig();
    
    // Initialize Supabase client with service role key for admin operations
    const supabase = createClient(
      config.supabaseUrl,
      config.supabaseServiceKey || config.supabaseKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );
    
    console.log(`Processing upload for ${email}, document: ${documentType}`);

    // Parse the file data and create a buffer
    const fileData = parseBase64File(file);
    
    // Generate a unique filename with timestamp and random string
    const timestamp = new Date().getTime();
    const randomStr = Math.random().toString(36).substring(2, 10);
    const fileExt = getFileExtension(fileData.fileName);
    const fileName = `${timestamp}-${randomStr}${fileExt}`;
    
    // Create a structured storage path: applications/[email]/[documentType]/filename
    const storagePath = `applications/${email}/${documentType}/${fileName}`;
    
    // Check if bucket exists and create it if it doesn't
    const bucketName = 'application-documents';
    
    try {
      // Check if bucket exists
      const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
      
      if (bucketsError) {
        console.error('Error checking buckets:', bucketsError);
        return { success: false, message: 'Storage system error', details: bucketsError.message };
      }
      
      // See if our bucket exists in the list
      const bucketExists = buckets.some(bucket => bucket.name === bucketName);
      
      // If bucket doesn't exist, create it
      if (!bucketExists) {
        console.log(`Bucket '${bucketName}' does not exist. Creating it...`);
        
        const { error: createBucketError } = await supabase.storage.createBucket(bucketName, {
          public: true, // Makes the bucket publicly accessible
          fileSizeLimit: 10 * 1024 * 1024 // 10MB limit per file
        });
        
        if (createBucketError) {
          console.error('Error creating bucket:', createBucketError);
          return { 
            success: false, 
            message: 'Failed to create storage bucket',
            details: createBucketError.message
          };
        }
        
        console.log(`Successfully created bucket '${bucketName}'`);
      }

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(bucketName)
        .upload(storagePath, fileData.data, {
          contentType: fileData.contentType,
          cacheControl: '3600',
          upsert: true  // Changed to true to overwrite if file exists
        });
        
      if (error) {
        console.error('Storage error:', error);
        return { success: false, message: error.message };
      }
      
      // Get the public URL (or signed URL if private access is needed)
      const { data: urlData } = supabase.storage
        .from(bucketName)
        .getPublicUrl(storagePath);
      
      console.log('Document uploaded successfully, URL:', urlData.publicUrl);
      
      // Create a document reference object with all necessary fields
      const documentReference = {
        storagePath,
        originalName: fileData.originalName || fileName,
        name: fileData.originalName || fileName, // Add a name field for compatibility
        size: fileData.data.length,
        type: fileData.contentType,
        uploadedAt: new Date().toISOString(),
        url: urlData.publicUrl
      };
      
      // Save the document reference in the application record
      const updateResult = await updateApplicationWithDocumentReference(
        supabase, 
        email, 
        documentType, 
        documentReference
      );
      
      if (updateResult?.error) {
        console.error('Failed to update application record:', updateResult.error);
        return { 
          success: true, // Still return success since the file was uploaded
          url: urlData.publicUrl,
          fileName: storagePath,
          originalName: fileData.originalName || fileName,
          warning: 'File uploaded but database record not updated',
          updateError: updateResult.error
        };
      }
      
      return { 
        success: true, 
        url: urlData.publicUrl, 
        fileName: storagePath,
        originalName: fileData.originalName || fileName
      };
    } catch (storageError) {
      console.error('Storage operation error:', storageError);
      return { 
        success: false, 
        message: 'Storage operation failed',
        details: storageError.message
      };
    }
  } catch (err) {
    console.error('Error processing document upload:', err);
    return { 
      success: false, 
      message: 'Error processing upload',
      details: err.message 
    };
  }
});

// Helper function to parse base64 file data
function parseBase64File(fileString) {
  // Format: data:application/pdf;base64,JVBERi0xLjQKJeLjz9...
  const matches = fileString.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
  
  if (!matches || matches.length !== 3) {
    throw new Error('Invalid file data format');
  }
  
  const contentType = matches[1];
  const base64Data = matches[2];
  const buffer = Buffer.from(base64Data, 'base64');
  
  // Extract original filename if included in the header (common in modern browsers)
  let originalName = null;
  const nameMatch = fileString.match(/name=([^;]+)/);
  if (nameMatch && nameMatch[1]) {
    originalName = nameMatch[1];
  }
  
  return {
    data: buffer,
    contentType,
    originalName,
    fileName: originalName || `document${getFileExtension(contentType)}`
  };
}

// Helper function to get file extension from content type
function getFileExtension(contentType) {
  const extensions = {
    'application/pdf': '.pdf',
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/png': '.png'
  };
  
  if (typeof contentType === 'string' && contentType.includes('/')) {
    return extensions[contentType] || `.${contentType.split('/')[1]}`;
  }
  
  return '';
}

// Helper function to update the application record with document reference
async function updateApplicationWithDocumentReference(supabase, email, documentType, documentInfo) {
  try {
    console.log(`Updating document reference for ${email}, document type: ${documentType}`);
    
    // First, get the current application record
    const { data: application, error: fetchError } = await supabase
      .from('admissions')
      .select('id, form_data')
      .eq('email', email)
      .single();
      
    if (fetchError) {
      console.error('Error fetching application:', fetchError);
      return { error: fetchError };
    }
    
    if (!application) {
      console.error('No application found for email:', email);
      return { error: new Error('Application not found') };
    }
    
    console.log(`Found application record with ID: ${application.id}`);
    
    // Update the form_data.documents object with the new document reference
    const formData = application.form_data || {};
    
    // Initialize documents object if it doesn't exist
    if (!formData.documents) {
      formData.documents = {};
    }
    
    // Store document reference
    formData.documents[documentType] = documentInfo;
    
    console.log(`Updating form_data with document reference for ${documentType}`);
    
    // Update the application record
    const { data, error: updateError } = await supabase
      .from('admissions')
      .update({ 
        form_data: formData,
        updated_at: new Date().toISOString()
      })
      .eq('id', application.id)
      .select();
      
    if (updateError) {
      console.error('Error updating application with document reference:', updateError);
      return { error: updateError };
    }
    
    console.log('Document reference successfully stored in application record');
    return { success: true, data };
  } catch (err) {
    console.error('Error in updateApplicationWithDocumentReference:', err);
    return { error: err };
  }
}
