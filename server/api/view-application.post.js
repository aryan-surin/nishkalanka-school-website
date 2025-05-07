import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { email, referenceNumber } = body;
    
    if (!email) {
      return {
        success: false,
        message: "Email is required to view an application"
      };
    }
    
    // Initialize Supabase client
    const config = useRuntimeConfig();
    const supabase = createClient(
      config.supabaseUrl,
      config.supabaseServiceKey || config.supabaseKey
    );
    
    console.log(`Fetching application for email: ${email}, reference: ${referenceNumber || 'Not provided'}`);
    
    // Query to find application
    let query = supabase.from('admissions')
      .select('*')
      .eq('email', email);
    
    // If reference number provided, use it to narrow down
    if (referenceNumber) {
      query = query.eq('reference_number', referenceNumber);
    }
    
    // Usually get the most recently submitted/updated one
    query = query.order('updated_at', { ascending: false });
    
    const { data, error } = await query.maybeSingle();
    
    if (error) {
      console.error('Error fetching application:', error);
      return {
        success: false,
        message: `Error fetching application: ${error.message}`
      };
    }
    
    if (!data) {
      return {
        success: false,
        message: "No application found for this email"
      };
    }
    
    // Return the application data
    return {
      success: true,
      data
    };
    
  } catch (error) {
    console.error('Error in view-application API:', error);
    return {
      success: false,
      message: `Server error: ${error.message}`
    };
  }
});
