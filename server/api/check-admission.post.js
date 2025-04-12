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
    // Get request body
    const body = await readBody(event);
    
    // Validate input
    if (!body || !body.email) {
      return createError({
        statusCode: 400,
        statusMessage: 'Email is required'
      });
    }
    
    const email = body.email.toLowerCase().trim();
    
    // Use Supabase if credentials are available
    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      
      const { data, error } = await supabase
        .from('admissions')
        .select('is_submitted')
        .eq('email', email)
        .single();
      
      if (error && error.code !== 'PGRST116') {
        console.error('Supabase error:', error);
        return createError({
          statusCode: 500,
          statusMessage: 'Database error'
        });
      }
      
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
    } else {
      // Fallback to simulated database check
      console.warn('SUPABASE_URL or SUPABASE_ANON_KEY not configured, using simulated data');
      
      // Add artificial delay to simulate server processing
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Check if email exists in our simulated "database"
      const hasSubmitted = submittedEmails.includes(email);
      
      // Return appropriate response
      return {
        status: hasSubmitted ? 'submitted' : 'new',
        message: hasSubmitted 
          ? 'An application with this email already exists' 
          : 'You can proceed with your application'
      };
    }
    
  } catch (error) {
    console.error('Error checking admission status:', error);
    
    return createError({
      statusCode: 500,
      statusMessage: 'Internal server error'
    });
  }
});
