<script setup>
// Reusable text box with a label and an error message. Works with v-model.
defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  modelValue: { type: String, default: '' },
  error: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  type: { type: String, default: 'text' },
  maxlength: { type: [String, Number], default: null },
});

defineEmits(['update:modelValue']);
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }} <span class="required">*</span></label>
    <input
      :id="id"
      class="input"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :aria-invalid="error ? 'true' : 'false'"
      :aria-describedby="error ? id + '-error' : null"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <p v-if="error" :id="id + '-error'" class="field-error">{{ error }}</p>
  </div>
</template>
