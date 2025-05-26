import { ref } from 'vue';

export function useRazorpay(formData, isProcessingPayment) {
  const runtimeConfig = useRuntimeConfig();
  
  // Load Razorpay script dynamically
  const loadRazorpayScript = () => {
    return new Promise((resolve, reject) => {
      if (window.Razorpay) {
        resolve(window.Razorpay);
        return;
      }
      
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => {
        if (window.Razorpay) {
          resolve(window.Razorpay);
        } else {
          reject(new Error('Razorpay SDK failed to load'));
        }
      };
      script.onerror = () => reject(new Error('Error loading Razorpay SDK'));
      document.body.appendChild(script);
    });
  };

  // Initialize payment
  const initiateRazorpayPayment = async (referenceNumber) => {
    try {
      isProcessingPayment.value = true;
      
      // Create order via server API
      const { data, error } = await $fetch('/api/create-payment', {
        method: 'POST',
        body: {
          amount: 500, // ₹500 application fee
          currency: 'INR',
          receipt: `APPLICATION-${referenceNumber}`,
          email: formData.email,
          name: formData.fullName || 'Applicant',
          contact: formData.studentMobile || formData.parentMobile || '',
        }
      });
      
      if (error || !data.orderId) {
        throw new Error(error || 'Failed to create payment order');
      }
      
      // Load Razorpay script
      await loadRazorpayScript();
      
      // Return a promise for payment completion
      return new Promise((resolve, reject) => {
        const options = {
          key: runtimeConfig.public.razorpayKeyId,
          amount: data.amount,
          currency: data.currency,
          name: 'Nishkalanka Mata English School',
          description: 'Application Fee',
          order_id: data.orderId,
          image: '/images/nshk_logo.png',
          prefill: {
            name: formData.fullName || '',
            email: formData.email || '',
            contact: formData.studentMobile || formData.parentMobile || '',
          },
          notes: {
            reference_number: referenceNumber,
            application_type: 'Class XI Admission',
          },
          theme: {
            color: '#1e40af',
          },
          modal: {
            ondismiss: () => {
              isProcessingPayment.value = false;
              resolve({ success: false, message: 'Payment cancelled by user' });
            },
          },
          handler: async (response) => {
            try {
              // Verify the payment with server
              const verificationResult = await $fetch('/api/verify-payment', {
                method: 'POST',
                body: {
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_signature: response.razorpay_signature,
                  reference_number: referenceNumber,
                  email: formData.email,
                }
              });
              
              if (verificationResult.success) {
                resolve({ success: true, payment_id: response.razorpay_payment_id });
              } else {
                resolve({ success: false, message: 'Payment verification failed' });
              }
            } catch (error) {
              console.error('Payment verification error:', error);
              resolve({ success: false, message: 'Error verifying payment' });
            } finally {
              isProcessingPayment.value = false;
            }
          },
        };

        // Initialize Razorpay
        const razorpayInstance = new window.Razorpay(options);
        razorpayInstance.open();
      });
    } catch (error) {
      console.error('Payment initiation error:', error);
      isProcessingPayment.value = false;
      return { success: false, message: error.message || 'Failed to initialize payment' };
    }
  };

  return {
    initiateRazorpayPayment,
  };
}
