import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    
    // Validate required parameters
    if (!body || !body.email || !body.action) {
      console.error('Missing required parameters in application-draft request');
      return {
        success: false,
        message: 'Email and action are required'
      };
    }
    
    const { email, action, formData, draftId } = body;
    
    // Initialize Supabase
    const config = useRuntimeConfig();
    const supabaseUrl = config.supabaseUrl || process.env.SUPABASE_URL;
    const supabaseKey = config.supabaseKey || process.env.SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseKey) {
      console.error('Missing Supabase credentials');
      return {
        success: false,
        message: 'Server configuration error'
      };
    }
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    console.log(`API: ${action} request for email: ${email}${draftId ? ', draft ID: ' + draftId : ''}`);
    
    // If you have any bucket references, ensure they use the correct name
    const bucketName = 'application-documents';

    // Handle different actions
    if (action === 'save') {
      // Save draft logic
      const saveResult = await saveDraft(supabase, email, formData);
      return {
        success: !saveResult.error,
        message: saveResult.error ? saveResult.error.message : 'Draft saved successfully',
        data: saveResult.data || null
      };
    } 
    else if (action === 'load') {
      // Load draft logic
      let query = supabase.from('admissions').select('*');
      
      // If specific draft ID provided, filter by that
      if (draftId) {
        query = query.eq('id', draftId);
      } else {
        // Otherwise filter by email
        query = query.eq('email', email);
      }
      
      // For now, let's get all drafts regardless of submission status
      // and handle that in our response
      const { data, error } = await query.maybeSingle();
      
      if (error) {
        console.error('Error loading draft:', error);
        return {
          success: false,
          message: `Error loading draft: ${error.message}`
        };
      }
      
      return {
        success: true,
        data: data || null,
        message: data ? 'Draft loaded successfully' : 'No draft found'
      };
    }
    else {
      return {
        success: false,
        message: `Unknown action: ${action}`
      };
    }
  } catch (error) {
    console.error('Application draft API error:', error);
    return {
      success: false,
      message: `Server error: ${error.message}`
    };
  }
});

// Function to save draft
async function saveDraft(supabase, email, formData) {
  try {
    // Create a deep copy and sanitize form data
    const sanitizedFormData = JSON.parse(JSON.stringify(formData || {}));
    
    // Handle file objects and other special cases
    if (sanitizedFormData.documents) {
      const documents = sanitizedFormData.documents;
      Object.keys(documents).forEach(key => {
        if (documents[key] && typeof documents[key] === 'object' && documents[key].name) {
          // CRITICAL FIX: Preserve all important document metadata
          documents[key] = {
            name: documents[key].name,
            size: documents[key].size || 0,
            type: documents[key].type || 'unknown',
            url: documents[key].url || null,                // Preserve URL
            storagePath: documents[key].storagePath || '',  // Preserve storage path
            uploadedAt: documents[key].uploadedAt || new Date().toISOString()
          };
          console.log(`Preserving document data for ${key}:`, documents[key]);
        }
      });
    }
    
    const now = new Date().toISOString();
    
    // Check if entry exists
    const { data: existingData, error: fetchError } = await supabase
      .from('admissions')
      .select('id, is_submitted')
      .eq('email', email)
      .single();
    
    if (fetchError && fetchError.code !== 'PGRST116') {
      return { error: fetchError };
    }
    
    let result;
    
    if (existingData) {
      // Don't update if already submitted
      if (existingData.is_submitted) {
        return { 
          error: { message: 'Cannot update submitted application' },
          data: existingData
        };
      }
      
      // Update existing draft
      result = await supabase
        .from('admissions')
        .update({
          form_data: sanitizedFormData,
          updated_at: now
        })
        .eq('id', existingData.id)
        .select();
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
        }])
        .select();
    }
    
    return result;
  } catch (error) {
    console.error('Error saving draft:', error);
    return { error };
  }
}
