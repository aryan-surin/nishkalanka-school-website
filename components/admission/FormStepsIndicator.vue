<template>
  <div class="mb-8">
    <div class="form-steps-container">
      <template v-for="(step, index) in steps" :key="index">
        <div 
          class="step-item"
          :class="{'opacity-50': currentStep < index}"
        >
          <div 
            class="step-circle"
            :class="currentStep >= index ? 'bg-primary' : 'bg-gray-300'"
          >
            {{ index + 1 }}
          </div>
          <span class="step-label">{{ step.label }}</span>
        </div>
        
        <div 
          v-if="index < steps.length - 1" 
          class="step-connector"
          :class="currentStep > index ? 'bg-primary' : 'bg-gray-300'"
        ></div>
      </template>
    </div>
  </div>
</template>

<script setup>
defineProps({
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
.form-steps-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  flex-wrap: wrap;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1;
  margin: 0 4px;
}

.step-circle {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 0.875rem;
}

.step-label {
  font-size: 0.75rem;
  margin-top: 0.5rem;
  text-align: center;
}

.step-connector {
  flex: 1;
  height: 0.25rem;
  margin: 0 0.5rem;
  min-width: 1rem;
}

/* Responsive styles */
@media (max-width: 640px) {
  .form-steps-container {
    padding: 0 8px;
  }
  
  .step-item {
    margin: 0 2px;
  }
  
  .step-circle {
    width: 2rem;
    height: 2rem;
    font-size: 0.75rem;
  }
  
  .step-label {
    font-size: 0.65rem;
    max-width: 60px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .step-connector {
    height: 0.125rem;
    margin: 0 0.25rem;
    min-width: 0.5rem;
  }
}

@media (max-width: 380px) {
  .form-steps-container {
    justify-content: center;
    gap: 8px 16px;
  }
  
  .step-item {
    flex-basis: 30%;
    margin-bottom: 12px;
  }
  
  .step-circle {
    width: 1.75rem;
    height: 1.75rem;
  }
  
  .step-connector {
    display: none;
  }
}
</style>
