<script setup>
// Reusable dropdown with a label and an error message. Works with v-model.
// options = [{ value: '1001', label: 'John (1001)' }, ...]
defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  modelValue: { type: String, default: '' },
  options: { type: Array, default: () => [] },
  placeholder: { type: String, default: 'Select...' },
  error: { type: String, default: '' },
});

defineEmits(['update:modelValue']);
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <select
      :id="id"
      class="select"
      :value="modelValue"
      :aria-invalid="error ? 'true' : 'false'"
      :aria-describedby="error ? id + '-error' : null"
      @change="$emit('update:modelValue', $event.target.value)"
    >
      <option value="" disabled>{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <p v-if="error" :id="id + '-error'" class="field-error">{{ error }}</p>
  </div>
</template>
