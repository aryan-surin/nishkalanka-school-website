<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4 max-w-6xl">
      
      <!-- Header -->
      <div class="bg-gradient-to-r from-primary to-blue-700 text-white rounded-lg shadow-lg p-8 mb-8">
        <h1 class="text-3xl md:text-4xl font-bold mb-4">Admission Details</h1>
        <p class="text-lg opacity-90">
          Admission forms for Classes Nursery to XII (including Class XI – Arts & Commerce) are available at the school office on all working days from 8:45 am to 2:50 pm for a fee of ₹300.
        </p>
      </div>

      <!-- Quick Actions -->
      <div class="flex flex-wrap gap-4 mb-8">
        <button
          @click="printPage"
          class="flex items-center gap-2 px-6 py-3 bg-white border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition font-semibold"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
          </svg>
          Print Details
        </button>
        
        <!-- TODO: Disabled Apply button with tooltip — admissions not currently open -->
        <div class="relative group inline-flex">
          <NuxtLink
            to="/admissions/apply"
            @click.prevent
            class="flex items-center gap-2 px-6 py-3 bg-gray-300 text-gray-500 rounded-lg font-semibold cursor-not-allowed pointer-events-none"
            aria-disabled="true"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            Apply Online Now
          </NuxtLink>
          <!-- Tooltip shown on hover -->
          <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 bg-gray-800 text-white text-sm rounded-lg px-3 py-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
            Admissions are currently closed. Please visit the school office (Mon–Sat, 8:45 AM – 2:50 PM).
            <div class="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
          </div>
        </div>
      </div>

      <!-- Documents Required -->
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        
        <!-- At Time of Admission -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-800">Documents Required at the Time of Admission</h2>
          </div>
          
          <ol class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="flex-shrink-0 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
              <div>
                <p class="font-semibold text-gray-800">Birth Certificate (Xerox Copy)</p>
                <p class="text-sm text-gray-600">Minimum Age criteria for Nursery: 2 Years & 6 Months</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <span class="flex-shrink-0 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
              <div>
                <p class="font-semibold text-gray-800">Passport Size Photo</p>
                <p class="text-sm text-gray-600">2 pieces</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <span class="flex-shrink-0 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
              <div>
                <p class="font-semibold text-gray-800">Transfer Certificate</p>
                <p class="text-sm text-gray-600">For Class-I to IX - ORIGINAL</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <span class="flex-shrink-0 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
              <div>
                <p class="font-semibold text-gray-800">Mark-sheet of previous Class</p>
                <p class="text-sm text-gray-600">I-VIII</p>
              </div>
            </li>
          </ol>
        </div>

        <!-- After Six Months -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-800">Documents Required after Six Months from the Date of Admission</h2>
          </div>
          
          <ol class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="flex-shrink-0 w-7 h-7 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">5</span>
              <div>
                <p class="font-semibold text-gray-800">Aadhar Card (Xerox Copy)</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <span class="flex-shrink-0 w-7 h-7 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">6</span>
              <div>
                <p class="font-semibold text-gray-800">Bank Pass Book for Class II-IX (Xerox Copy)</p>
              </div>
            </li>
          </ol>

          <!-- Important Note -->
          <div class="mt-6 bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
            <div class="flex items-start">
              <svg class="h-5 w-5 text-blue-400 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
              </svg>
              <div>
                <p class="text-sm font-semibold text-blue-800">Please Note</p>
                <p class="text-sm text-blue-700 mt-1">
                  These documents must be submitted within six months of admission to complete the enrollment process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Fee Structure -->
      <div class="bg-white rounded-lg shadow-md p-6 md:p-8 mb-8">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
            <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
          </div>
          <h2 class="text-2xl md:text-3xl font-bold text-gray-800">Present Fee Structure for AY 2026</h2>
        </div>

        <!-- Responsive Table -->
        <div class="overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <!-- Main header row -->
              <tr class="bg-primary text-white">
                <th class="border border-gray-300 px-4 py-3 text-left font-semibold" rowspan="2">Particulars</th>
                <th class="border border-gray-300 px-4 py-3 text-center font-semibold" colspan="6">Nursery-IV, V-X, XI-XII</th>
              </tr>
              <!-- Sub-header row -->
              <tr class="bg-blue-800 text-white text-xs">
                <th class="border border-gray-300 px-3 py-2 text-center font-semibold">New Admission<br>Nur-IV</th>
                <th class="border border-gray-300 px-3 py-2 text-center font-semibold">Readmission<br>L.K.G-IV</th>
                <th class="border border-gray-300 px-3 py-2 text-center font-semibold">New Admission<br>V-IX</th>
                <th class="border border-gray-300 px-3 py-2 text-center font-semibold">Readmission<br>Class V-X</th>
                <th class="border border-gray-300 px-3 py-2 text-center font-semibold">New Admission<br>XI</th>
                <th class="border border-gray-300 px-3 py-2 text-center font-semibold">Readmission<br>Class XII</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-semibold">3 Months Fee <span class="text-xs font-normal text-gray-500">(Rs.750/-/800/-)</span></td>
                <td class="border border-gray-300 px-4 py-2 text-center">2250.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">2250.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">2400.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">2400.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">2400.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">2400.00</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-semibold">Admission Fee</td>
                <td class="border border-gray-300 px-4 py-2 text-center">2000.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">0</td>
                <td class="border border-gray-300 px-4 py-2 text-center">2000.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">0</td>
                <td class="border border-gray-300 px-4 py-2 text-center">2000.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">0</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-semibold">Annual Fee</td>
                <td class="border border-gray-300 px-4 py-2 text-center">1500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">1500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">1500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">1500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">1500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">1500.00</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-semibold">Registration</td>
                <td class="border border-gray-300 px-4 py-2 text-center">0</td>
                <td class="border border-gray-300 px-4 py-2 text-center">0</td>
                <td class="border border-gray-300 px-4 py-2 text-center">0</td>
                <td class="border border-gray-300 px-4 py-2 text-center">0</td>
                <td class="border border-gray-300 px-4 py-2 text-center">1500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">0</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-semibold">Building Fund</td>
                <td class="border border-gray-300 px-4 py-2 text-center">900.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">900.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">900.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">900.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">900.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">900.00</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-semibold">School Fund</td>
                <td class="border border-gray-300 px-4 py-2 text-center">800.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">800.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">800.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">800.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">800.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">800.00</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2 font-semibold">Celebration</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2 font-semibold">Cleanliness</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
                <td class="border border-gray-300 px-4 py-2 text-center">500.00</td>
              </tr>
              <tr class="bg-primary text-white font-bold">
                <td class="border border-gray-300 px-4 py-3">Total Fee</td>
                <td class="border border-gray-300 px-4 py-3 text-center">Rs. 8450.00</td>
                <td class="border border-gray-300 px-4 py-3 text-center">Rs. 6450.00</td>
                <td class="border border-gray-300 px-4 py-3 text-center">Rs. 8600.00</td>
                <td class="border border-gray-300 px-4 py-3 text-center">Rs. 6600.00</td>
                <td class="border border-gray-300 px-4 py-3 text-center">Rs. 10100.00</td>
                <td class="border border-gray-300 px-4 py-3 text-center">Rs. 6600.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Fee Notes -->
        <div class="mt-6 space-y-3">
          <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
            <p class="text-sm text-yellow-800">
              <span class="font-semibold">Note:</span> Fees are subject to change. Please verify current fees at the school office.
            </p>
          </div>
        </div>
      </div>

      <!-- Hostel Information -->
      <div class="bg-gradient-to-r from-pink-50 to-purple-50 border-2 border-purple-200 rounded-lg shadow-md p-6 mb-8">
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
            <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
          </div>
          <div>
            <h3 class="text-xl font-bold text-purple-900 mb-2">Hostel Facility</h3>
            <p class="text-purple-800 font-semibold">
              NB: Hostel is available only for GIRLS for Class I – XII.
            </p>
            <p class="text-sm text-purple-700 mt-2">
              For hostel admission and fee details, please contact the school office during working hours.
            </p>
          </div>
        </div>
      </div>

      <!-- Contact Information -->
      <div class="bg-white rounded-lg shadow-md p-6 md:p-8">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>
        
        <div class="grid md:grid-cols-2 gap-6">
          <div class="flex items-start gap-4">
            <div class="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </div>
            <div>
              <p class="font-semibold text-gray-800 mb-1">Email</p>
              <a href="mailto:school.nishka@gmail.com" class="text-primary hover:underline">
                school.nishka@gmail.com
              </a>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div class="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <div>
              <p class="font-semibold text-gray-800 mb-1">Office Hours</p>
              <p class="text-gray-600">Monday - Saturday</p>
              <p class="text-gray-600">8:45 AM - 2:50 PM</p>
            </div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="mt-8 pt-6 border-t">
          <div class="text-center">
            <p class="text-gray-700 mb-4">Ready to apply for admission?</p>
          <!-- TODO: Disabled Apply button with tooltip — admissions not currently open -->
          <div class="relative group inline-flex">
            <NuxtLink
              to="/admissions/apply"
              @click.prevent
              class="inline-flex items-center gap-2 px-8 py-4 bg-gray-300 text-gray-500 rounded-lg font-bold text-lg shadow cursor-not-allowed pointer-events-none"
              aria-disabled="true"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              Apply Online Now
            </NuxtLink>
            <!-- Tooltip shown on hover -->
            <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 bg-gray-800 text-white text-sm rounded-lg px-4 py-3 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
              <p class="font-semibold mb-1">Admissions are currently closed</p>
              <p class="text-gray-300 text-xs">Online applications are not open at this time. For enquiries, please visit the school office (Mon–Sat, 8:45 AM – 2:50 PM).</p>
              <div class="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
            </div>
          </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default'
})

useHead({
  title: 'Admission Details - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Complete admission details, fee structure, and document requirements for Nishkalanka Mata English School. Classes from Nursery to IX.' },
    { name: 'keywords', content: 'admission details, fee structure, school admission, document requirements, Nishkalanka school' }
  ]
})

const printPage = () => {
  window.print()
}
</script>

<style scoped>
@media print {
  button {
    display: none;
  }
  .no-print {
    display: none;
  }
}

/* Responsive table for mobile */
@media (max-width: 768px) {
  table {
    font-size: 0.75rem;
  }
  th, td {
    padding: 0.5rem 0.25rem;
  }
}
</style>
