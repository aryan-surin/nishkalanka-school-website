<template>
  <div>
    <!-- Header Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Payment Successful</h1>
        <p class="text-xl text-white text-center mt-4">
          Your admission application has been successfully processed
        </p>
      </div>
    </div>

    <!-- Success Content -->
    <div class="container mx-auto px-4 py-8 mb-12">
      <div class="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <div v-if="isLoading" class="text-center py-10">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p class="mt-4 text-gray-600">Verifying your payment...</p>
        </div>

        <div v-else-if="error" class="text-center py-8">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-primary mb-3">Verification Issue</h2>
          <p class="text-gray-700 mb-6">{{ error }}</p>
          
          <div class="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button @click="retryVerification" class="px-6 py-3 bg-primary hover:bg-blue-800 text-white font-bold rounded-md transition">
              Try Again
            </button>
            <NuxtLink to="/contact" class="px-6 py-3 bg-primary hover:bg-blue-800 text-white font-bold rounded-md transition">
              Contact Support
            </NuxtLink>
          </div>
        </div>

        <div v-else class="text-center">
          <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h2 class="text-3xl font-bold text-primary mb-4">Payment Confirmed!</h2>
          
          <p class="text-lg text-gray-700 mb-6">
            Your payment has been processed successfully and your admission application is now complete.
          </p>
          
          <div v-if="paymentInfo" class="bg-gray-50 p-6 rounded-md mb-8 text-left">
            <h3 class="text-xl font-semibold text-primary mb-4 border-b pb-2">Application Details</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p class="text-gray-600 text-sm">Reference Number</p>
                <p class="font-semibold">#{{ paymentInfo.referenceNumber }}</p>
              </div>
              <div>
                <p class="text-gray-600 text-sm">Payment Amount</p>
                <p class="font-semibold">₹{{ paymentInfo.amount }}</p>
              </div>
              <div>
                <p class="text-gray-600 text-sm">Payment Date</p>
                <p class="font-semibold">{{ paymentInfo.date }}</p>
              </div>
              <div>
                <p class="text-gray-600 text-sm">Status</p>
                <p class="font-semibold text-green-600">Completed</p>
              </div>
              
              <!-- Added Stripe Transaction ID -->
              <div class="col-span-1 md:col-span-2">
                <p class="text-gray-600 text-sm">Transaction ID</p>
                <p class="font-semibold font-mono text-sm">{{ paymentInfo.transactionId || 'N/A' }}</p>
              </div>
            </div>

            <div class="bg-blue-50 p-4 rounded-md mb-8 mt-6">
              <h4 class="font-semibold text-blue-800 mb-2">Next Steps</h4>
              <ul class="text-sm text-blue-700 list-disc list-inside space-y-1">
                <li>A confirmation email has been sent to your registered email address</li>
                <li>Our admissions team will review your application within 7-10 working days</li>
                <li>You will be contacted for an interview if your application meets our initial criteria</li>
                <li>You can check your application status anytime through our portal</li>
              </ul>
            </div>
            
            <!-- Added Payment Receipt Download Button -->
            <div class="text-center mt-4">
              <button @click="downloadReceipt" class="inline-flex items-center justify-center px-4 py-2 bg-green-100 text-green-700 font-medium rounded-md hover:bg-green-200 transition">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                </svg>
                Download Payment Receipt
              </button>
            </div>
          </div>
          
          <div class="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <NuxtLink to="/" class="w-full sm:w-auto px-6 py-3 bg-primary hover:bg-blue-800 text-white font-bold rounded-md transition-all duration-300 shadow-md hover:shadow-lg text-center">
              Return to Homepage
            </NuxtLink>
            
            <NuxtLink to="/admissions/status" class="w-full sm:w-auto px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-md transition-all duration-300 text-center">
              View Application Status
            </NuxtLink>
          </div>
          
          <p class="mt-8 text-sm text-gray-500">
            If you need any assistance, please contact our admissions office at 
            <a href="tel:03532550464" class="text-primary hover:underline">0353 255 0464</a>.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

// Set page metadata
useHead({
  title: 'Payment Successful - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Your application payment has been successfully processed' },
    { name: 'robots', content: 'noindex, nofollow' } // Prevent indexing of payment pages
  ]
});

const router = useRouter();
const route = useRoute();

// Payment information
const paymentInfo = ref(null);
const isLoading = ref(true);
const error = ref(null);

// Format receipt for download
const downloadReceipt = () => {
  if (!paymentInfo.value) return;
  
  // Create receipt content
  const receiptContent = `
    NISHKALANKA MATA ENGLISH SCHOOL
    ==============================
    ADMISSION PAYMENT RECEIPT
    ------------------------------
    Reference: #${paymentInfo.value.referenceNumber}
    Date: ${paymentInfo.value.date}
    Amount Paid: ₹${paymentInfo.value.amount}
    Transaction ID: ${paymentInfo.value.transactionId || 'N/A'}
    Status: COMPLETED
    
    This is an electronically generated receipt.
    For any queries, contact the admission office at 0353 255 0464.
  `;
  
  // Create file and download
  const blob = new Blob([receiptContent], { type: 'text/plain' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `payment_receipt_${paymentInfo.value.referenceNumber}.txt`;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
};

// Retry verification if it fails
const retryVerification = async () => {
  error.value = null;
  isLoading.value = true;
  await verifyPayment();
};

// Verify payment with server
const verifyPayment = async () => {
  try {
    const sessionId = route.query.session_id;
    
    if (!sessionId) {
      error.value = 'No payment session found. Please contact the admissions office.';
      isLoading.value = false;
      return;
    }
    
    // Get user email from localStorage or auth state
    const userEmail = localStorage.getItem('application_email') || '';
    
    // Verify payment with server
    const response = await $fetch('/api/stripe/verify-payment', {
      method: 'POST',
      body: {
        email: userEmail,
        sessionId: sessionId
      }
    }).catch(err => {
      console.error('API error:', err);
      throw new Error('Unable to verify payment with server');
    });
    
    if (response.success) {
      // Format payment info
      paymentInfo.value = {
        referenceNumber: response.referenceNumber || 'N/A',
        amount: response.amount ? (response.amount / 100).toFixed(2) : '520.00', // Convert from paise to rupees
        date: new Date().toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
        email: response.email,
        transactionId: response.transactionId || sessionId.substring(0, 16) + '...'
      };
      
      // Save application status in localStorage for quick reference
      localStorage.setItem('application_status', 'completed');
      localStorage.setItem('application_reference', response.referenceNumber || 'N/A');
    } else {
      throw new Error(response.message || 'Payment verification failed');
    }
  } catch (err) {
    console.error('Error verifying payment:', err);
    error.value = err.message || 'Unable to verify payment. Please contact admissions office.';
  } finally {
    isLoading.value = false;
  }
};

// Verify payment on mount
onMounted(verifyPayment);
</script>

<style scoped>
/* Add print styles for receipt printing */
@media print {
  .bg-primary {
    background-color: white !important;
    color: black !important;
  }
  
  .text-white {
    color: black !important;
  }
  
  a, button {
    display: none !important;
  }
  
  .shadow-md {
    box-shadow: none !important;
  }
  
  .py-16 {
    padding-top: 1rem !important;
    padding-bottom: 1rem !important;
  }
  
  .bg-green-100, .bg-blue-50 {
    background-color: white !important;
  }
  
  .text-green-600, .text-blue-700, .text-blue-800 {
    color: black !important;
  }
}
</style>
