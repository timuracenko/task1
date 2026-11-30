<script setup lang="ts">
import type { WorkRequest } from '~/types/models'
import { useKeyboardNav } from '~/composables/useKeyboardNav'

const props = withDefaults(
  defineProps<{
    requests: WorkRequest[]
    view?: 'grid' | 'list'
  }>(),
  { view: 'grid' }
)

const emit = defineEmits<{
  (e: 'select', request: WorkRequest): void
  (e: 'open', request: WorkRequest): void
}>()

const itemRefs = ref<HTMLElement[]>([])
const { attach, handlers, reset } = useKeyboardNav()

watch(
  () => props.requests.length,
  () => reset()
)

attach({
  enabled: () => props.requests.length > 0,
  itemCount: () => props.requests.length,
  getItem: (i) => itemRefs.value[i] ?? null,
  onActivate: (i) => {
    const r = props.requests[i]
    if (r) emit('open', r)
  }
})

function setItemRef(el: any, i: number) {
  if (el) itemRefs.value[i] = el as HTMLElement
}
</script>

<template>
  <div
    class="request-list"
    :class="`request-list--${view}`"
    role="list"
    aria-label="Список заявок"
    @keydown="handlers.onKeydown"
  >
    <div
      v-for="(r, i) in requests"
      :key="r.id"
      :ref="(el) => setItemRef(el, i)"
      :role="'listitem'"
      class="request-list__item"
      @mouseenter="emit('select', r)"
      @focus="emit('select', r)"
    >
      <RequestCard
        :request="r"
        :active="i === 0"
        @activate="emit('open', r)"
      />
    </div>
  </div>
</template>

<style scoped>
.request-list {
  display: grid;
  gap: 16px;
}
.request-list--grid {
  grid-template-columns: repeat(3, 1fr);
}
.request-list--list {
  grid-template-columns: 1fr;
}
.request-list--grid .request-list__item {
  min-width: 0;
}

@media (max-width: 1279px) and (min-width: 768px) {
  .request-list--grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 767px) {
  .request-list--grid,
  .request-list--list {
    grid-template-columns: 1fr;
  }
}
</style>