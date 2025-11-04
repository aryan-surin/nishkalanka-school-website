// import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    // Get Stripe webhook secret from config
    const config = useRuntimeConfig();
    // const stripe = new Stripe(config.stripeSecretKey);
    // const endpointSecret = config.stripeWebhookSecret;
    
    // STRIPE FUNCTIONALITY TEMPORARILY DISABLED
    return createError({
      statusCode: 503,
      statusMessage: 'Stripe payment gateway is currently disabled'
    });
    
    /* // Stripe webhook handling code (commented out for now)
    // Get raw body from request
    const rawBody = await readRawBody(event);
    
    // Get Stripe signature from headers
    const signature = getHeader(event, 'stripe-signature');
    
    if (!signature) {
      return createError({
        statusCode: 400,
        statusMessage: 'Missing Stripe signature'
      });
    }
    
    // Verify the webhook signature
    let stripeEvent;
    try {
      stripeEvent = stripe.webhooks.constructEvent(
        rawBody,
        signature,
        endpointSecret
      );
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return createError({
        statusCode: 400,
        statusMessage: `Webhook Error: ${err.message}`
      });
    }
    
    // Initialize Supabase client
    const supabase = createClient(
      config.supabaseUrl,
      config.supabaseKey
    );
    
    // Handle the event
    switch (stripeEvent.type) {
      case 'checkout.session.completed': {
        const session = stripeEvent.data.object;
        
        // Extract reference number from metadata
        const { referenceNumber } = session.metadata;
        
        if (!referenceNumber) {
          console.error('No reference number found in session metadata');
          return createError({
            statusCode: 400,
            statusMessage: 'Invalid webhook payload: missing reference number'
          });
        }
        
        // Update application status in database
        const { error } = await supabase
          .from('admissions')
          .update({
            payment_status: 'completed',
            payment_completed_at: new Date().toISOString(),
            application_status: 'complete'
          })
          .eq('reference_number', referenceNumber);
        
        if (error) {
          console.error('Error updating application status:', error);
          return createError({
            statusCode: 500,
            statusMessage: 'Database error'
          });
        }
        
        // Optionally send email notification here
        
        break;
      }
      
      case 'checkout.session.expired': {
        // Handle expired checkout sessions
        const session = stripeEvent.data.object;
        const { referenceNumber } = session.metadata;
        
        if (referenceNumber) {
          await supabase
            .from('admissions')
            .update({
              payment_status: 'expired'
            })
            .eq('reference_number', referenceNumber);
        }
        
        break;
      }
    }
    
    return { received: true };
    */ // End of commented Stripe code
    
  } catch (error) {
    console.error('Error processing webhook:', error);
    
    return createError({
      statusCode: 500,
      statusMessage: 'Server error processing webhook'
    });
  }
});
