<script setup lang="ts">
import type { RequestFilters } from '~/types/models'
import { useRequests } from '~/composables/useRequests'

useSeoMeta({
  title: 'Заявки — WorkFlow'
})

const { filteredRequests, loading, error, isEmpty, filters, setFilters, resetFilters, fetchRequests } = useRequests()

function applyFilters(next: RequestFilters) {
  setFilters(next)
}

onMounted(() => {
  if (filteredRequests.value.length === 0 && !loading.value) fetchRequests()
})

const showErrorState = ref(false)

async function load() {
  await fetchRequests()
}

async function simulateError() {
  await fetchRequests({ fail: true })
}

function navigateToRequest(item: { id: string; number: string }) {
  navigateTo(`/requests/${item.number}`)
}
</script>

<template>
  <section class="requests-page">
    <div class="requests-page__head">
      <div>
        <h2 class="requests-page__title">Заявки</h2>
        <p class="text-secondary">Список заявок команды с фильтрами по статусу и приоритету</p>
      </div>
      <div class="requests-page__tools">
        <UiButton variant="secondary" size="sm" @click="load">Обновить</UiButton>
        <UiButton variant="ghost" size="sm" @click="simulateError">Симуляция ошибки</UiButton>
      </div>
    </div>

    <FilterBar class="requests-page__filters" :filters="filters" @update:filters="applyFilters($event)" @reset="resetFilters()" />

    <StateLoading v-if="loading" :items="4" title="Загружаем заявки…" />
    <StateError v-else-if="error" :message="error" retryable @retry="load" />
    <StateEmpty v-else-if="isEmpty" title="Заявок не найдено" @action="resetFilters()" action-label="Сбросить фильтры" />
    <RequestList
      v-else
      :requests="filteredRequests"
      view="grid"
      @open="navigateToRequest"
    />
  </section>
</template>

<style scoped>
.requests-page__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.requests-page__title {
  margin: 0;
  font-size: 20px;
}
.requests-page__head p {
  margin: 4px 0 0;
  font-size: 14px;
}
.requests-page__tools {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.requests-page__filters {
  margin-bottom: 24px;
  padding: 20px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--color-radius-md);
}
@media (max-width: 767px) {
  .requests-page__filters {
    padding: 16px;
  }
}
</style>