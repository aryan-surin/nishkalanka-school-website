import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { file, email, fileName } = body;
    
    if (!file || !email || !fileName) { // Added fileName check
      return { 
        success: false, 
        message: 'Missing required fields (file, email, or fileName)' 
      };
    }
    
    // Remove data:image/jpeg;base64, prefix to get just the base64 content
    const base64Content = file.split(',')[1];
    if (!base64Content) {
        return {
            success: false,
            message: 'Invalid file format (not base64)'
        };
    }
    const buffer = Buffer.from(base64Content, 'base64');
    
    // Sanitize email to use as folder name
    const sanitizedEmail = email.replace(/[^\w.-]/g, '_');
    
    // Generate a unique file name
    const timestamp = new Date().getTime();
    const fileExtension = fileName.split('.').pop();
    if (!fileExtension) {
        return {
            success: false,
            message: 'Invalid file name (no extension)'
        };
    }
    const uniqueFileName = `${sanitizedEmail}/payment_proof/${timestamp}.${fileExtension}`;
    
    // Initialize Supabase client with your project's URL and anon key
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_KEY;

    if (!supabaseUrl || !supabaseKey) {
        console.error('Supabase URL or Key is not defined in environment variables.');
        return {
            success: false,
            message: 'Server configuration error (Supabase credentials missing)'
        };
    }
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Upload the file to the 'application-documents' bucket
    const { data, error } = await supabase
      .storage
      .from('application-documents') // Ensure this bucket name is correct
      .upload(uniqueFileName, buffer, {
        contentType: `image/${fileExtension}`, // Ensure this matches the actual file type
        upsert: true // Consider if upsert is desired or if new uploads should always be new files
      });
    
    if (error) {
      console.error('Supabase storage error:', error);
      return {
        success: false,
        message: 'Failed to store file in Supabase',
        details: error.message
      };
    }
    
    // Get public URL for the uploaded file
    const { data: urlData } = supabase
      .storage
      .from('application-documents')
      .getPublicUrl(uniqueFileName);

    if (!urlData || !urlData.publicUrl) {
        console.error('Failed to get public URL for Supabase object:', uniqueFileName);
        return {
            success: false,
            message: 'File uploaded but failed to retrieve public URL',
            fileName: uniqueFileName,
            originalName: fileName,
        };
    }
    
    return {
      success: true,
      message: 'Payment proof uploaded successfully',
      fileName: uniqueFileName, // This is the path in Supabase storage
      originalName: fileName,
      url: urlData.publicUrl
    };
    
  } catch (error) {
    console.error('Server error during payment proof upload:', error);
    return {
      success: false,
      message: 'Server error during upload',
      details: error.message || String(error) // Ensure error details are provided
    };
  }
});
