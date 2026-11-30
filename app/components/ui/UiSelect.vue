<script setup lang="ts">
interface SelectOption {
  label: string
  value: string
}

defineProps<{
  modelValue: string
  options: SelectOption[]
  label?: string
  name: string
  placeholder?: string
}>()

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>

<template>
  <div class="select">
    <label v-if="label" :for="name" class="select__label">{{ label }}</label>
    <select
      :id="name"
      :name="name"
      class="select__control"
      :value="modelValue"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option value="all" v-if="placeholder">{{ placeholder }}</option>
      <option v-for="opt in options" :key="opt.value" :value="opt.value" :selected="modelValue === opt.value">
        {{ opt.label }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.select__label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-bottom: 6px;
}
.select__control {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--color-radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 14px;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238a92a6' stroke-width='2'%3e%3cpath d='m6 9 6 6 6-6'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 34px;
}
.select__control:hover:not(:disabled) {
  border-color: #cdd2e0;
}
.select__control:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>