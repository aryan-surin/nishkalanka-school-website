import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    const { email } = await readBody(event);
    
    if (!email) {
      return { 
        success: false, 
        message: 'Email is required' 
      };
    }

    // Get Supabase client
    const config = useRuntimeConfig();
    const supabaseUrl = config.supabaseUrl;
    const supabaseServiceKey = config.supabaseServiceKey || config.supabaseKey;
    
    if (!supabaseUrl || !supabaseServiceKey) {
      return {
        success: false,
        message: 'Database configuration error'
      };
    }
    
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
    
    // Fetch application data - FIXED TABLE NAME FROM admission_applications TO admissions
    const { data: applicationData, error: applicationError } = await supabase
      .from('admissions')  // CORRECT TABLE NAME
      .select('*')
      .eq('email', email)
      .order('created_at', { ascending: false })  // Changed from submitted_at to created_at as safer option
      .limit(1)
      .maybeSingle();
      
    if (applicationError) {
      return {
        success: false,
        message: 'Error retrieving application',
        error: applicationError.message
      };
    }
    
    if (!applicationData) {
      return {
        success: false,
        message: 'Application not found'
      };
    }
    
    // Fetch payment information if available
    let paymentData = null;
    if (applicationData.payment_id) {
      const { data: payment, error: paymentError } = await supabase
        .from('admission_payments')
        .select('*')
        .eq('payment_id', applicationData.payment_id)
        .maybeSingle();
        
      if (!paymentError && payment) {
        paymentData = payment;
      }
    }
    
    // If no specific payment record found, try to find by email
    if (!paymentData) {
      const { data: payments, error: paymentsError } = await supabase
        .from('admission_payments')
        .select('*')
        .eq('email', email)
        .eq('status', 'completed')
        .order('payment_date', { ascending: false })
        .limit(1);
        
      if (!paymentsError && payments && payments.length > 0) {
        paymentData = payments[0];
      }
    }
    
    // Return application with payment data
    return {
      success: true,
      data: {
        ...applicationData,
        payment: paymentData
      }
    };
  } catch (error) {
    console.error('Error retrieving application:', error);
    return {
      success: false,
      message: 'Server error retrieving application',
      error: error.message
    };
  }
});
