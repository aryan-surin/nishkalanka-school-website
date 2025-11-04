// import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    
    // Validate input
    if (!body || !body.email) {
      return createError({
        statusCode: 400,
        statusMessage: 'Email is required'
      });
    }
    
    const { email } = body;
    
    // Initialize Stripe with secret key
    const config = useRuntimeConfig();
    // const stripe = new Stripe(config.stripeSecretKey);
    
    // STRIPE FUNCTIONALITY TEMPORARILY DISABLED
    return createError({
      statusCode: 503,
      statusMessage: 'Stripe payment gateway is currently disabled'
    });
    
    /* // Stripe resume payment code (commented out for now)
    // Initialize Supabase client
    const supabase = createClient(
      config.supabaseUrl,
      config.supabaseKey
    );
    
    // Get the pending application for this email
    const { data, error } = await supabase
      .from('admissions')
      .select('id, reference_number, payment_intent')
      .eq('email', email)
      .eq('is_submitted', true)
      .eq('payment_status', 'pending')
      .order('updated_at', { ascending: false })
      .limit(1)
      .single();
    
    if (error || !data) {
      return createError({
        statusCode: 404,
        statusMessage: 'No pending application found'
      });
    }
    
    // Check if there's an existing payment intent
    if (data.payment_intent) {
      try {
        // Retrieve the payment intent
        const paymentIntent = await stripe.paymentIntents.retrieve(data.payment_intent);
        
        // If it's not expired, create a new checkout session using the same payment intent
        if (paymentIntent.status !== 'canceled' && paymentIntent.status !== 'succeeded') {
          const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: 'payment',
            customer_email: email,
            client_reference_id: data.reference_number,
            success_url: `${config.public.appUrl}/admissions/form?payment_success=true&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${config.public.appUrl}/admissions/form?payment_cancel=true`,
            payment_intent: data.payment_intent,
            metadata: {
              referenceNumber: data.reference_number,
              applicationId: data.id
            }
          });
          
          return {
            url: session.url
          };
        }
      } catch (err) {
        console.error('Error retrieving payment intent:', err);
        // Continue to create a new payment intent
      }
    }
    
    // Create line items for Stripe
    const lineItems = [
      {
        price_data: {
          currency: 'inr',
          product_data: {
            name: 'Application Fee',
            description: `Admission Application Fee - Reference #${data.reference_number}`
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
    
    // Create a new checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      customer_email: email,
      client_reference_id: data.reference_number,
      success_url: `${config.public.appUrl}/admissions/form?payment_success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${config.public.appUrl}/admissions/form?payment_cancel=true`,
      metadata: {
        referenceNumber: data.reference_number,
        applicationId: data.id
      }
    });
    
    // Update application with new payment intent
    await supabase
      .from('admissions')
      .update({
        payment_intent: session.payment_intent
      })
      .eq('id', data.id);
    
    return {
      url: session.url
    };
    */ // End of commented Stripe code
    
  } catch (error) {
    console.error('Error resuming payment:', error);
    
    return createError({
      statusCode: 500,
      statusMessage: 'Failed to resume payment session'
    });
  }
});
