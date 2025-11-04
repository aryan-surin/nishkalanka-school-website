// import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    
    // Validate input
    if (!body || !body.email || !body.sessionId) {
      return createError({
        statusCode: 400,
        statusMessage: 'Email and session ID are required'
      });
    }
    
    const { email, sessionId } = body;
    
    // Initialize Stripe with secret key
    const config = useRuntimeConfig();
    // const stripe = new Stripe(config.stripeSecretKey);
    
    // STRIPE FUNCTIONALITY TEMPORARILY DISABLED
    return createError({
      statusCode: 503,
      statusMessage: 'Stripe payment gateway is currently disabled'
    });
    
    /* // Stripe verification code (commented out for now)
    // Initialize Supabase client
    const supabase = createClient(
      config.supabaseUrl,
      config.supabaseKey
    );
    
    // Retrieve session from Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    
    if (!session || session.payment_status !== 'paid') {
      return {
        success: false,
        status: 'not_paid',
        message: 'Payment has not been completed'
      };
    }
    
    // Get reference number from session
    const { referenceNumber } = session.metadata;
    
    // Update application status if needed
    // This is a fallback in case webhook didn't process properly
    const { data, error } = await supabase
      .from('admissions')
      .select('payment_status')
      .eq('reference_number', referenceNumber)
      .eq('email', email)
      .single();
    
    if (error) {
      return createError({
        statusCode: 500,
        statusMessage: 'Database error'
      });
    }
    
    if (data.payment_status !== 'completed') {
      // Update payment status
      await supabase
        .from('admissions')
        .update({
          payment_status: 'completed',
          payment_completed_at: new Date().toISOString(),
          application_status: 'complete'
        })
        .eq('reference_number', referenceNumber);
    }
    
    return {
      success: true,
      status: 'paid',
      message: 'Payment successfully verified'
    };
    */ // End of commented Stripe code
    
  } catch (error) {
    console.error('Error verifying payment:', error);
    
    return createError({
      statusCode: 500,
      statusMessage: 'Failed to verify payment'
    });
  }
});
