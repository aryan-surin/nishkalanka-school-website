import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { 
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
      reference_number,
      email
    } = body;
    
    // Validate required fields
    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !email) {
      return { success: false, message: 'Missing payment verification parameters' };
    }
    
    // Get Razorpay secret from runtime config
    const config = useRuntimeConfig();
    const secret = config.razorpayKeySecret;
    
    if (!secret) {
      console.error('Razorpay secret missing');
      return { success: false, message: 'Payment verification configuration error' };
    }
    
    // Verify signature
    const generatedSignature = crypto
      .createHmac('sha256', secret)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');
    
    const isValidSignature = generatedSignature === razorpay_signature;
    
    if (!isValidSignature) {
      return { success: false, message: 'Payment verification failed: Invalid signature' };
    }
    
    // Initialize Supabase client
    const supabaseUrl = config.supabaseUrl;
    const supabaseServiceKey = config.supabaseServiceKey || config.supabaseKey;
    
    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('Supabase credentials missing');
      return { success: false, message: 'Database configuration error' };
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
    
    // Record payment in database
    const { error: paymentError } = await supabase
      .from('admission_payments')
      .insert({
        payment_id: razorpay_payment_id,
        order_id: razorpay_order_id,
        email: email,
        reference_number: reference_number,
        amount: body.amount || 500, // Default to ₹500 if not specified
        status: 'completed',
        payment_date: new Date().toISOString()
      });
    
    if (paymentError) {
      console.error('Error recording payment:', paymentError);
      // Payment verified but failed to record - consider it successful still
      console.warn('Payment verified but failed to record in database');
    }
    
    // Update application status to submitted (if it exists)
    const { error: updateError } = await supabase
      .from('admissions')  // FIXED: Changed from admission_applications to admissions
      .update({ 
        status: 'submitted',
        payment_status: 'paid',
        payment_id: razorpay_payment_id,
        payment_date: new Date().toISOString()
      })
      .eq('email', email);
    
    if (updateError) {
      console.error('Error updating application status:', updateError);
      // Still return success as payment was valid
    }
    
    return { 
      success: true, 
      message: 'Payment verified successfully',
      payment_id: razorpay_payment_id
    };
  } catch (error) {
    console.error('Payment verification error:', error);
    return { success: false, message: error.message || 'Payment verification failed' };
  }
});
