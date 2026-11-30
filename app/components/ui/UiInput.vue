<script setup lang="ts">
defineProps<{
  modelValue: string
  name: string
  label?: string
  type?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  autocomplete?: string
}>()

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>

<template>
  <div class="field">
    <label v-if="label" :for="name" class="field__label">{{ label }}</label>
    <input
      :id="name"
      :name="name"
      :type="type ?? 'text'"
      class="field__input"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :autocomplete="autocomplete"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
  </div>
</template>

<style scoped>
.field__label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-bottom: 6px;
}
.field__input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--color-radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.field__input::placeholder {
  color: var(--color-text-muted);
}
.field__input:hover:not(:disabled) {
  border-color: #cdd2e0;
}
.field__input:focus-visible {
  border-color: var(--color-primary);
  box-shadow: var(--focus-ring);
  outline: none;
}
.field__input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>