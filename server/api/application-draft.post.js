import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

export default defineEventHandler(async (event) => {
  try {
    // Get request body
    const body = await readBody(event);
    
    // Validate input
    if (!body || !body.email || !body.action) {
      return createError({
        statusCode: 400,
        statusMessage: 'Email and action are required'
      });
    }
    
    const { email, action, formData } = body;
    
    // Initialize Supabase client
    if (!supabaseUrl || !supabaseKey) {
      return createError({
        statusCode: 500,
        statusMessage: 'Server configuration error: Supabase credentials missing'
      });
    }
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Handle action based on request
    if (action === 'save') {
      return await saveDraft(supabase, email, formData);
    } else if (action === 'load') {
      return await loadDraft(supabase, email);
    } else {
      return createError({
        statusCode: 400,
        statusMessage: 'Invalid action. Must be "save" or "load"'
      });
    }
  } catch (error) {
    console.error('Error handling application draft:', error);
    return createError({
      statusCode: 500,
      statusMessage: 'Internal server error'
    });
  }
});

// Function to save draft
async function saveDraft(supabase, email, formData) {
  try {
    // Create a deep copy to avoid modifying the original
    const sanitizedFormData = JSON.parse(JSON.stringify(formData || {}));
    
    // Remove file objects from documents, store only metadata
    if (sanitizedFormData.documents) {
      const documents = sanitizedFormData.documents;
      
      Object.keys(documents).forEach(key => {
        // Check if it's an object with file-like properties
        if (documents[key] && typeof documents[key] === 'object' && documents[key].name) {
          // Keep just file name and size for reference
          documents[key] = {
            name: documents[key].name,
            size: documents[key].size || 0,
            type: documents[key].type || 'unknown'
          };
        }
      });
    }
    
    // Use current timestamp in ISO format
    const now = new Date().toISOString();
    
    // First check if entry exists
    const { data: existingData, error: fetchError } = await supabase
      .from('admissions')
      .select('id, created_at')
      .eq('email', email)
      .single();
    
    if (fetchError && fetchError.code !== 'PGRST116') {
      console.error('Supabase error checking existing draft:', fetchError);
      return createError({
        statusCode: 500,
        statusMessage: `Database error: ${fetchError.message}`
      });
    }
    
    let result;
    
    // Update or insert based on if entry exists
    if (existingData) {
      // Update existing draft
      result = await supabase
        .from('admissions')
        .update({
          form_data: sanitizedFormData,
          updated_at: now
        })
        .eq('id', existingData.id);
    } else {
      // Insert new draft
      result = await supabase
        .from('admissions')
        .insert([{
          email,
          form_data: sanitizedFormData,
          is_submitted: false,
          created_at: now,
          updated_at: now
        }]);
    }
    
    if (result.error) {
      console.error('Supabase error saving draft:', result.error);
      return createError({
        statusCode: 500,
        statusMessage: `Error saving draft: ${result.error.message}`
      });
    }
    
    return {
      success: true,
      message: 'Draft saved successfully',
      timestamp: now
    };
  } catch (error) {
    console.error('Exception in saveDraft:', error);
    return createError({
      statusCode: 500,
      statusMessage: `Exception saving draft: ${error.message}`
    });
  }
}

// Function to load draft
async function loadDraft(supabase, email) {
  try {
    const { data, error } = await supabase
      .from('admissions')
      .select('form_data, created_at, updated_at')
      .eq('email', email)
      .single();
    
    if (error) {
      console.error('Supabase error loading draft:', error);
      return createError({
        statusCode: 500,
        statusMessage: `Error loading draft: ${error.message}`
      });
    }
    
    if (!data) {
      return {
        success: false,
        message: 'No draft found'
      };
    }
    
    // Format last updated time for display
    let lastUpdated = 'Unknown';
    if (data.updated_at) {
      try {
        const updatedDate = new Date(data.updated_at);
        lastUpdated = updatedDate.toLocaleString();
      } catch (e) {
        console.error('Error parsing date:', e);
      }
    }
    
    return {
      success: true,
      message: 'Draft loaded successfully',
      data: data.form_data,
      lastSaved: lastUpdated,
      metadata: {
        created_at: data.created_at,
        updated_at: data.updated_at
      }
    };
  } catch (error) {
    console.error('Exception in loadDraft:', error);
    return createError({
      statusCode: 500,
      statusMessage: `Exception loading draft: ${error.message}`
    });
  }
}
