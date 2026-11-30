<script setup lang="ts">
interface ChipOption<T extends string> {
  value: T
  label: string
}

withDefaults(
  defineProps<{
    modelValue: string
    options: ChipOption<string>[]
    name: string
  }>(),
  {}
)

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const itemsRef = ref<HTMLElement[]>([])
</script>

<template>
  <div class="chip-group" role="group" :aria-label="name">
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      :ref="(el) => itemsRef.push(el as HTMLElement)"
      class="chip"
      :class="{ 'chip--active': modelValue === opt.value }"
      :aria-pressed="modelValue === opt.value"
      @click="$emit('update:modelValue', opt.value)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<style scoped>
.chip-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.chip {
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}
.chip:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.chip--active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}
.chip--active:hover {
  color: #fff;
}
.chip:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>