<script setup lang="ts">
import { statusOptions, priorityOptions } from '~/utils/labels'
import { departments } from '~/utils/mockData'
import type { RequestFilters } from '~/types/models'

const props = defineProps<{
  filters: RequestFilters
  defaults?: Partial<RequestFilters>
  inline?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:filters', value: RequestFilters): void
  (e: 'reset'): void
}>()

const local = reactive<RequestFilters>({
  status: props.filters.status,
  priority: props.filters.priority,
  department: props.filters.department,
  search: props.filters.search
})

function set<K extends keyof RequestFilters>(key: K, value: RequestFilters[K]) {
  local[key] = value
  emit('update:filters', { ...local })
}

const departmentOptions = departments.map((d) => ({ label: d, value: d }))

function onReset() {
  local.status = 'all'
  local.priority = 'all'
  local.department = 'all'
  local.search = ''
  emit('update:filters', { ...local })
  emit('reset')
}
</script>

<template>
  <div class="filter-bar" :class="{ 'filter-bar--inline': inline }">
    <div class="filter-bar__row">
      <ChipFilter
        v-model="local.status"
        :options="statusOptions"
        name="Фильтр по статусу"
        @update:modelValue="set('status', $event as RequestFilters['status'])"
      />
    </div>
    <div class="filter-bar__controls">
      <UiSelect
        :model-value="local.priority"
        :options="priorityOptions"
        name="priority"
        label="Приоритет"
        @update:model-value="set('priority', $event as RequestFilters['priority'])"
      />
      <UiSelect
        :model-value="local.department"
        :options="departmentOptions"
        name="department"
        label="Отдел"
        placeholder="Все отделы"
        @update:model-value="set('department', $event)"
      />
      <UiSearch
        :model-value="local.search"
        name="search"
        label="Поиск"
        placeholder="Поиск по заявке…"
        @update:model-value="set('search', $event)"
      />
      <button class="filter-bar__reset" type="button" @click="onReset">
        Сбросить
      </button>
    </div>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.filter-bar__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 14px;
}
.filter-bar__controls > :deep(.select),
.filter-bar__controls > :deep(.search) {
  min-width: 180px;
  flex: 1 1 180px;
}
.filter-bar__reset {
  background: none;
  border: none;
  color: var(--color-primary);
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  padding: 6px 8px;
  border-radius: 6px;
  margin-bottom: 2px;
}
.filter-bar__reset:hover {
  background: var(--color-primary-focus);
}
</style>