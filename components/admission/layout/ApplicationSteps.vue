<template>
  <div class="mb-8">
    <div class="flex flex-wrap justify-center mb-4">
      <div 
        v-for="(step, index) in steps" 
        :key="index"
        class="step-container"
        :class="{'md:flex-1': true}"
      >
        <div 
          class="flex items-center" 
          :class="{'justify-center': index !== steps.length - 1}"
        >
          <div 
            class="step-circle" 
            :class="{
              'bg-primary text-white': currentStep > index,
              'bg-primary text-white border-primary': currentStep === index,
              'bg-gray-100 text-gray-400': currentStep < index
            }"
          >
            <template v-if="currentStep > index">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </template>
            <template v-else>
              {{ index + 1 }}
            </template>
          </div>
          <div v-if="index !== steps.length - 1" class="step-connector" :class="{'bg-primary': currentStep > index}"></div>
        </div>
        <div class="text-center mt-2 text-sm md:text-base">
          <span 
            class="step-label" 
            :class="{
              'font-semibold text-primary': currentStep === index,
              'text-gray-800': currentStep > index,
              'text-gray-400': currentStep < index
            }"
          >
            {{ step.label }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  steps: {
    type: Array,
    required: true
  },
  currentStep: {
    type: Number,
    required: true
  }
});
</script>

<style scoped>
.step-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 8px;
}

.step-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid;
  font-weight: 600;
  z-index: 1;
}

.step-connector {
  flex-grow: 1;
  height: 2px;
  background-color: #e5e7eb;
  margin: 0 2px;
}

.step-label {
  display: inline-block;
  white-space: nowrap;
  max-width: 100px;
}

@media (min-width: 640px) {
  .step-label {
    max-width: none;
  }
}
</style>
