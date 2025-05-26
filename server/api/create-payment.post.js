import Razorpay from 'razorpay';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { amount, currency, receipt, email, name } = body;
    
    // Validate required fields
    if (!amount || !currency || !receipt) {
      return {
        error: 'Missing required parameters',
        status: 400
      };
    }
    
    // Get Razorpay credentials from runtime config
    const config = useRuntimeConfig();
    const razorpayKeyId = config.razorpayKeyId;
    const razorpayKeySecret = config.razorpayKeySecret;
    
    if (!razorpayKeyId || !razorpayKeySecret) {
      console.error('Razorpay credentials missing');
      return {
        error: 'Payment gateway configuration error',
        status: 500
      };
    }
    
    // Initialize Razorpay
    const razorpay = new Razorpay({
      key_id: razorpayKeyId,
      key_secret: razorpayKeySecret
    });
    
    // Create order
    const orderOptions = {
      amount: amount * 100, // Razorpay uses amount in smallest currency unit (paise)
      currency: currency,
      receipt: receipt,
      notes: {
        email: email,
        name: name,
        application_type: 'Class XI Admission'
      }
    };
    
    // Create order in Razorpay
    const order = await razorpay.orders.create(orderOptions);
    
    return {
      data: {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency
      },
      status: 200
    };
  } catch (error) {
    console.error('Error creating payment order:', error);
    return {
      error: error.message || 'Failed to create payment order',
      status: 500
    };
  }
});
