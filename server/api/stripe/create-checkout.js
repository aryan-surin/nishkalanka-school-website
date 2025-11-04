// import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    
    // Validate input
    if (!body || !body.referenceNumber) {
      return createError({
        statusCode: 400,
        statusMessage: 'Reference number is required'
      });
    }
    
    const { referenceNumber, email } = body;
    
    // Initialize Stripe with your secret key
    const config = useRuntimeConfig();
    // const stripe = new Stripe(config.stripeSecretKey);
    
    // STRIPE FUNCTIONALITY TEMPORARILY DISABLED
    return createError({
      statusCode: 503,
      statusMessage: 'Stripe payment gateway is currently disabled'
    });
    
    /* // Stripe checkout code (commented out for now)
    // Initialize Supabase client
    const supabase = createClient(
      config.supabaseUrl,
      config.supabaseKey
    );
    
    // Verify the application exists
    const { data, error } = await supabase
      .from('admissions')
      .select('id, email, form_data')
      .eq('reference_number', referenceNumber)
      .single();
    
    if (error || !data) {
      return createError({
        statusCode: 404,
        statusMessage: 'Application not found'
      });
    }
    
    // Create line items for Stripe
    const lineItems = [
      {
        price_data: {
          currency: 'inr',
          product_data: {
            name: 'Application Fee',
            description: `Admission Application Fee - Reference #${referenceNumber}`
          },
          unit_amount: 50000, // ₹500.00 (in paise)
        },
        quantity: 1,
      },
      {
        price_data: {
          currency: 'inr',
          product_data: {
            name: 'Processing Fee',
            description: 'Payment processing fee'
          },
          unit_amount: 2000, // ₹20.00 (in paise)
        },
        quantity: 1,
      }
    ];
    
    // Create a checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      customer_email: data.email,
      client_reference_id: referenceNumber,
      success_url: `${config.public.appUrl}/admissions/form?payment_success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${config.public.appUrl}/admissions/form?payment_cancel=true`,
      metadata: {
        referenceNumber,
        applicationId: data.id
      }
    });
    
    // Update application with payment intent
    await supabase
      .from('admissions')
      .update({
        payment_intent: session.payment_intent,
        payment_status: 'pending'
      })
      .eq('id', data.id);
    
    return {
      sessionId: session.id,
      url: session.url
    };
    */ // End of commented Stripe code
    
  } catch (error) {
    console.error('Error creating checkout session:', error);
    
    return createError({
      statusCode: 500,
      statusMessage: 'Failed to create checkout session'
    });
  }
});
