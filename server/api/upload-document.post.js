import { v4 as uuidv4 } from 'uuid';
import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    const { file, email, documentType } = await readBody(event);
    
    // Validate inputs
    if (!file || !email || !documentType) {
      return { 
        success: false, 
        message: 'Missing required parameters'
      };
    }
    
    // Extract file data from base64 string
    const matches = file.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
    
    if (!matches || matches.length !== 3) {
      return { 
        success: false, 
        message: 'Invalid file format'
      };
    }
    
    // Get file type and base64 data
    const fileType = matches[1];
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, 'base64');
    
    // Get file extension from MIME type
    const extension = fileType.split('/')[1] || 'pdf';
    
    // Create a unique filename with original filename embedded
    const originalName = `document-${documentType}.${extension}`;
    const sanitizedEmail = email.replace(/[^\w.-]/g, '_'); // Sanitize email for use in path
    
    // Updated path structure to match bucket expectations
    const fileName = `${sanitizedEmail}/${documentType}/${uuidv4()}-${originalName}`;
    
    console.log('Uploading file to path:', fileName);
    
    // Get config with bucket name from environment variable - ensure correct bucket name
    const config = useRuntimeConfig();
    const bucketName = 'application-documents'; // Hardcode to match Supabase bucket name exactly
    
    // Get Supabase client using SERVICE_ROLE key for uploads
    const supabaseUrl = process.env.SUPABASE_URL || 'https://trrlwmmwyteewrqvkcud.supabase.co';
    const supabaseServiceKey = config.supabaseServiceKey || process.env.SUPABASE_KEY; // Use config first, fall back to env var
    
    if (!supabaseServiceKey) {
      console.error('Missing service role key for upload');
      return {
        success: false,
        message: 'Server configuration error: Missing authentication key'
      };
    }
    
    // Create client with SERVICE_ROLE key and explicit auth config
    const supabase = createClient(
      supabaseUrl,
      supabaseServiceKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );
    
    // Upload file to Supabase Storage
    const { data, error } = await supabase
      .storage
      .from(bucketName)
      .upload(fileName, buffer, {
        contentType: fileType,
        upsert: true
      });
      
    if (error) {
      console.error('Supabase storage error:', error);
      return { 
        success: false, 
        message: 'File upload failed', 
        details: error.message 
      };
    }
    
    console.log('File uploaded successfully:', fileName);
    
    // Get public URL for the file
    const { data: urlData } = supabase
      .storage
      .from(bucketName)
      .getPublicUrl(fileName);
      
    return {
      success: true,
      message: 'File uploaded successfully',
      fileName: fileName,
      originalName: originalName,
      url: urlData.publicUrl
    };
  } catch (error) {
    console.error('Document upload error:', error);
    return {
      success: false,
      message: 'Server error during upload',
      details: error.message
    };
  }
});
