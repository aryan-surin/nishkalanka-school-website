import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

export default defineEventHandler(async (event) => {
  try {
    // Get request body
    const body = await readBody(event);
    
    // Validate input
    if (!body || !body.email || !body.formData) {
      return createError({
        statusCode: 400,
        statusMessage: 'Email and form data are required'
      });
    }
    
    const { email, formData } = body;
    
    // Initialize Supabase client
    if (!supabaseUrl || !supabaseKey) {
      return createError({
        statusCode: 500,
        statusMessage: 'Server configuration error: Supabase credentials missing'
      });
    }
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Sanitize form data
    const sanitizedFormData = JSON.parse(JSON.stringify(formData || {}));
    
    // Handle documents similar to the draft saving
    if (sanitizedFormData.documents) {
      const documents = sanitizedFormData.documents;
      Object.keys(documents).forEach(key => {
        if (documents[key] && typeof documents[key] === 'object' && documents[key].name) {
          // CRITICAL FIX: Preserve URL and storagePath
          documents[key] = {
            name: documents[key].name,
            size: documents[key].size || 0,
            type: documents[key].type || 'unknown',
            url: documents[key].url || null, // Preserve URL
            storagePath: documents[key].storagePath || '', // Preserve storagePath
            uploadedAt: documents[key].uploadedAt || new Date().toISOString() // Preserve upload timestamp
          };
        }
      });
    }
    
    // Generate timestamp
    const now = new Date().toISOString();
    
    // Check if application already exists
    const { data: existingData, error: fetchError } = await supabase
      .from('admissions')
      .select('id, is_submitted')
      .eq('email', email)
      .single();
    
    if (fetchError && fetchError.code !== 'PGRST116') {
      console.error('Supabase error checking existing application:', fetchError);
      return createError({
        statusCode: 500,
        statusMessage: `Database error: ${fetchError.message}`
      });
    }
    
    // Generate reference number (you can customize this format)
    const referenceNumber = `NM${new Date().getFullYear()}${Math.floor(100000 + Math.random() * 900000)}`;
    
    let result;
    
    // Update or insert based on if entry exists
    if (existingData) {
      // If already submitted, don't allow resubmission
      if (existingData.is_submitted) {
        return {
          success: false,
          message: 'Application has already been submitted',
          status: 'submitted'
        };
      }
      
      // Update existing record to submitted status
      result = await supabase
        .from('admissions')
        .update({
          form_data: sanitizedFormData,
          is_submitted: true,
          submitted_at: now,
          updated_at: now,
          reference_number: referenceNumber
        })
        .eq('id', existingData.id);
    } else {
      // Insert new submitted application
      result = await supabase
        .from('admissions')
        .insert([{
          email,
          form_data: sanitizedFormData,
          is_submitted: true,
          created_at: now,
          updated_at: now,
          submitted_at: now,
          reference_number: referenceNumber
        }]);
    }
    
    if (result.error) {
      console.error('Supabase error submitting application:', result.error);
      return createError({
        statusCode: 500,
        statusMessage: `Error submitting application: ${result.error.message}`
      });
    }
    
    return {
      success: true,
      message: 'Application submitted successfully',
      referenceNumber: referenceNumber,
      timestamp: now
    };
  } catch (error) {
    console.error('Error handling application submission:', error);
    return createError({
      statusCode: 500,
      statusMessage: `Internal server error: ${error.message}`
    });
  }
});
