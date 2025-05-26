import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    // Get raw body for signature verification
    const rawBody = await readRawBody(event, 'utf8');
    const body = JSON.parse(rawBody);
    
    // Get headers
    const headers = getHeaders(event);
    const signature = headers['x-razorpay-signature'];
    
    if (!signature) {
      console.error('Missing Razorpay signature header');
      return { status: 'error', message: 'Missing signature' };
    }
    
    // Get webhook secret from runtime config
    const config = useRuntimeConfig();
    const webhookSecret = config.razorpayWebhookSecret;
    
    if (!webhookSecret) {
      console.error('Webhook secret missing');
      return { status: 'error', message: 'Configuration error' };
    }
    
    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawBody)
      .digest('hex');
    
    if (expectedSignature !== signature) {
      console.error('Invalid webhook signature');
      return { status: 'error', message: 'Invalid signature' };
    }
    
    // Process the webhook event
    const event_type = body.event;
    
    if (!event_type) {
      console.error('Missing event type in webhook payload');
      return { status: 'error', message: 'Invalid payload' };
    }
    
    // Initialize Supabase client
    const supabaseUrl = config.supabaseUrl;
    const supabaseServiceKey = config.supabaseServiceKey || config.supabaseKey;
    
    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('Supabase credentials missing');
      return { status: 'error', message: 'Database configuration error' };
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
    
    // Handle payment events
    if (event_type === 'payment.captured' || event_type === 'payment.authorized') {
      const payment = body.payload.payment.entity;
      
      if (!payment) {
        console.error('Payment entity missing in webhook payload');
        return { status: 'error', message: 'Invalid payment data' };
      }
      
      // Extract email from notes if available
      const email = payment.notes?.email;
      const reference_number = payment.notes?.reference_number;
      
      if (!email) {
        console.warn('Email not found in payment notes');
      }
      
      // Record payment in database
      if (email) {
        const { error: paymentError } = await supabase
          .from('admission_payments')
          .upsert({
            payment_id: payment.id,
            order_id: payment.order_id,
            email: email,
            reference_number: reference_number,
            amount: payment.amount / 100, // Convert from paise to rupees
            status: payment.status,
            payment_date: new Date().toISOString()
          }, { onConflict: 'payment_id' });
        
        if (paymentError) {
          console.error('Error recording payment from webhook:', paymentError);
        }
        
        // Update application status to submitted (if it exists and has a reference number)
        if (reference_number) {
          const { error: updateError } = await supabase
            .from('admissions')  // FIXED: Changed from admission_applications to admissions
            .update({ 
              status: 'submitted',
              payment_status: 'paid',
              payment_id: payment.id,
              payment_date: new Date().toISOString()
            })
            .eq('email', email);
          
          if (updateError) {
            console.error('Error updating application status from webhook:', updateError);
          }
        }
      }
    }
    
    // Acknowledge the webhook
    return { status: 'success', message: 'Webhook processed' };
  } catch (error) {
    console.error('Webhook error:', error);
    return { status: 'error', message: error.message || 'Webhook processing failed' };
  }
});
