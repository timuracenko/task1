<script setup lang="ts">
defineProps<{
  title?: string
  message?: string
  retryable?: boolean
}>()

const emit = defineEmits<{
  (e: 'retry'): void
}>()
</script>

<template>
  <div class="state" role="alert">
    <div class="state__icon state__icon--error" aria-hidden="true">!</div>
    <h3 class="state__title">{{ title ?? 'Ошибка загрузки' }}</h3>
    <p class="state__message text-secondary">{{ message ?? 'Не удалось загрузить данные. Попробуйте ещё раз.' }}</p>
    <UiButton v-if="retryable" variant="secondary" size="sm" class="state__action" @click="emit('retry')">
      Повторить
    </UiButton>
  </div>
</template>

<style scoped>
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  padding: 48px 20px;
}
.state__icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 6px;
}
.state__icon--error {
  background: #fee2e2;
  color: var(--color-danger);
}
.state__title {
  margin: 0;
  font-size: 16px;
}
.state__message {
  margin: 0;
  max-width: 360px;
  font-size: 14px;
}
.state__action {
  margin-top: 8px;
}
</style>