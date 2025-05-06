import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

// Fallback to simulated data if Supabase credentials are not available
const submittedEmails = [
  'test@example.com',
  'student@school.com',
  'demo@gmail.com',
  'admin@nishkalanka.com'
];

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    
    if (!body || !body.email) {
      return {
        status: 'error',
        message: 'Email is required'
      };
    }
    
    const { email } = body;
    
    // Initialize Supabase
    const config = useRuntimeConfig();
    const supabase = createClient(
      config.supabaseUrl || process.env.SUPABASE_URL,
      config.supabaseKey || process.env.SUPABASE_ANON_KEY
    );
    
    console.log(`Checking admission status for email: ${email}`);
    
    const { data, error } = await supabase
      .from('admissions')
      .select('is_submitted')
      .eq('email', email)
      .maybeSingle();
    
    if (error && error.code !== 'PGRST116') {
      console.error('Supabase error:', error);
      return {
        status: 'error',
        message: 'Database error'
      };
    }
    
    // Return appropriate status
    if (data?.is_submitted) {
      return { 
        status: 'submitted', 
        message: 'An application with this email already exists' 
      };
    } else if (data) {
      return { 
        status: 'draft', 
        message: 'You have a draft application' 
      };
    } else {
      return { 
        status: 'new', 
        message: 'You can proceed with your application' 
      };
    }
    
  } catch (error) {
    console.error('Check admission API error:', error);
    return {
      status: 'error',
      message: `Server error: ${error.message}`
    };
  }
});
