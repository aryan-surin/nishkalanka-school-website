import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';
import { Buffer } from 'buffer';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    
    // Validate input
    if (!body || !body.file || !body.email || !body.documentType) {
      return createError({
        statusCode: 400,
        statusMessage: 'Missing required fields: file, email, and documentType'
      });
    }
    
    const { file, email, documentType } = body;
    
    // Initialize Supabase client
    const config = useRuntimeConfig();
    const supabase = createClient(
      config.supabaseUrl,
      config.supabaseKey
    );
    
    // Extract file data and metadata
    const { data: fileData, fileName, contentType } = parseBase64File(file);
    
    // Generate a unique file name
    const uniqueFileName = `${documentType}_${randomUUID()}_${fileName}`;
    const filePath = `${email}/${uniqueFileName}`;
    
    // Upload to Supabase Storage
    const { data, error } = await supabase
      .storage
      .from('admission_documents')
      .upload(filePath, fileData, {
        contentType,
        cacheControl: '3600'
      });
      
    if (error) {
      console.error('Supabase storage error:', error);
      return createError({
        statusCode: 500,
        statusMessage: `Error uploading file: ${error.message}`
      });
    }
    
    // Get public URL for the uploaded file
    const { data: { publicUrl } } = supabase
      .storage
      .from('admission_documents')
      .getPublicUrl(filePath);
    
    return {
      success: true,
      url: publicUrl,
      fileName: uniqueFileName,
      originalName: fileName,
      documentType
    };
    
  } catch (error) {
    console.error('Error handling file upload:', error);
    return createError({
      statusCode: 500,
      statusMessage: `Server error: ${error.message}`
    });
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
  
  // Extract file name from content type if provided, otherwise use generic name
  let fileName = 'document';
  const extension = contentType.split('/')[1];
  if (extension) {
    fileName += `.${extension}`;
  }
  
  return {
    data: buffer,
    contentType,
    fileName
  };
}
