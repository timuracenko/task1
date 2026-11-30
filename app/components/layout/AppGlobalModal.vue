<script setup lang="ts">
import { useAppModal } from '~/composables/useAppModal'

const { modal, closeModal } = useAppModal()
</script>

<template>
  <UiModal :model-value="modal.open" :title="modal.title" @update:model-value="closeModal">
    <p class="app-modal__message">{{ modal.message }}</p>
    <template #footer="{ close }">
      <UiButton variant="secondary" @click="close">Отмена</UiButton>
      <UiButton variant="danger" @click="close">Подтвердить</UiButton>
    </template>
  </UiModal>
</template>

<style scoped>
.app-modal__message {
  margin: 0;
  color: var(--color-text-secondary);
}
</style>