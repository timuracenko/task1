<script setup lang="ts">
import type { WorkRequest } from '~/types/models'
import { formatDate, formatDateTime } from '~/utils/labels'
import { useRequests } from '~/composables/useRequests'
import { useAppModal } from '~/composables/useAppModal'

const route = useRoute()
const { getById, findByNumber } = useRequests()
const { openModal } = useAppModal()

const request = ref<WorkRequest | null>(null)
const notFound = ref(false)
const pageLoading = ref(true)

onMounted(async () => {
  const param = String(route.params.id)
  let found = getById(param)
  if (!found) {
    found = await findByNumber(param)
  }
  if (found && getById(found.id)) {
    request.value = getById(found.id) ?? null
  } else {
    notFound.value = true
  }
  pageLoading.value = false
})

watch(
  () => route.params.id,
  async () => {
    pageLoading.value = true
    const param = String(route.params.id)
    const found = await findByNumber(param)
    request.value = found ?? null
    notFound.value = !found
    pageLoading.value = false
  }
)

function addComment(text: string) {
  if (!request.value) return
  const nowIso = new Date().toISOString()
  request.value.comments.push({
    id: `local-${Date.now()}`,
    author: { id: 'me', name: 'Вы', email: 'me@workflow.ru', role: 'employee', avatarColor: '#6366f1' },
    text,
    created_at: nowIso
  })
  request.value.timeline.push({
    id: `ev-${Date.now()}`,
    type: 'comment',
    title: 'Комментарий добавлен',
    author: 'Вы',
    created_at: nowIso
  })
  request.value.updatedAt = nowIso
}

function changeStatus(status: WorkRequest['status']) {
  if (!request.value || request.value.status === status) return
  request.value.status = status
  request.value.timeline.push({
    id: `ev-${Date.now()}`,
    type: 'status_change',
    title: `Статус изменён на «${labelFor(status)}»`,
    author: 'Вы',
    created_at: new Date().toISOString()
  })
}

function labelFor(status: WorkRequest['status']): string {
  const map = {
    open: 'Открыта',
    in_progress: 'В работе',
    review: 'На проверке',
    closed: 'Закрыта'
  }
  return map[status]
}

function confirmClose() {
  openModal({
    title: 'Закрыть заявку',
    message: `Перевести заявку ${request.value?.number} в статус «Закрыта»?`
  })
  // После подтверждения модалки для демо переведём статус
  setTimeout(() => {
    changeStatus('closed')
  }, 400)
}
</script>

<template>
  <section class="detail">
    <div class="detail__back">
      <button class="detail__back-btn" @click="navigateTo('/requests')">← К списку заявок</button>
    </div>

    <StateLoading v-if="pageLoading" :items="2" title="Загружаем заявку…" />

    <StateError v-else-if="notFound" title="Заявка не найдена" retryable @retry="navigateTo('/requests')">
    </StateError>

    <template v-else-if="request">
      <div class="detail__head">
        <div class="detail__title-block">
          <div class="detail__badges">
            <span class="detail__number">{{ request.number }}</span>
            <UiBadge kind="status" :status="request.status" />
            <UiBadge kind="priority" :priority="request.priority" />
          </div>
          <h2 class="detail__title">{{ request.title }}</h2>
          <p class="detail__meta text-secondary">
            {{ request.department }} · {{ request.category }} · создана {{ formatDate(request.createdAt) }}
          </p>
        </div>
        <div class="detail__actions">
          <button class="status-btn" @click="changeStatus('in_progress')">В работу</button>
          <button class="status-btn" @click="changeStatus('review')">На проверку</button>
          <UiButton size="sm" variant="danger" @click="confirmClose">Закрыть</UiButton>
        </div>
      </div>

      <div class="detail__grid">
        <div class="detail__main">
          <UiCard class="detail__card">
            <h3 class="detail__subhead">Описание</h3>
            <p class="detail__description">{{ request.description }}</p>
          </UiCard>

          <UiCard class="detail__card">
            <div class="detail__card-head">
              <h3 class="detail__subhead">Timeline</h3>
            </div>
            <RequestTimeline :events="request.timeline" />
          </UiCard>
        </div>

        <aside class="detail__side">
          <UiCard class="detail__card">
            <h3 class="detail__subhead">Исполнитель</h3>
            <div class="assignee">
              <UiAvatar v-if="request.assignee" :name="request.assignee.name" :color="request.assignee.avatarColor" />
              <div>
                <p class="assignee__name">{{ request.assignee?.name ?? 'Не назначен' }}</p>
                <p class="assignee__role text-muted">{{ request.assignee ? request.assignee.role : '—' }}</p>
              </div>
            </div>
          </UiCard>

          <UiCard class="detail__card">
            <h3 class="detail__subhead">Сведения</h3>
            <dl class="info-list">
              <div class="info-list__row">
                <dt>Заявитель</dt>
                <dd>{{ request.requester.name }}</dd>
              </div>
              <div class="info-list__row">
                <dt>Срок</dt>
                <dd>{{ request.deadline ? formatDate(request.deadline) : '—' }}</dd>
              </div>
              <div class="info-list__row">
                <dt>Обновлена</dt>
                <dd>{{ formatDateTime(request.updatedAt) }}</dd>
              </div>
            </dl>
          </UiCard>
        </aside>
      </div>

      <UiCard class="detail__card detail__comments-card">
        <h3 class="detail__subhead">Комментарии</h3>
        <RequestComments :comments="request.comments" @add="addComment" />
      </UiCard>
    </template>
  </section>
</template>

<style scoped>
.detail__back {
  margin-bottom: 16px;
}
.detail__back-btn {
  background: none;
  border: none;
  color: var(--color-primary);
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  padding: 6px 0;
}
.detail__back-btn:hover {
  text-decoration: underline;
}

.detail__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.detail__badges {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.detail__number {
  font-weight: 700;
  color: var(--color-primary);
  font-size: 13px;
}
.detail__title {
  margin: 0;
  font-size: 24px;
  line-height: 1.3;
}
.detail__meta {
  margin: 6px 0 0;
  font-size: 14px;
}
.detail__actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.status-btn {
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  border-radius: var(--color-radius-sm);
  color: var(--color-text);
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}
.status-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.detail__grid {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 20px;
  align-items: start;
}
.detail__main {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.detail__side {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.detail__card {
  padding: 20px;
}
.detail__cards {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.detail__card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.detail__subhead {
  margin: 0 0 16px;
  font-size: 16px;
}
.detail__description {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
}

.assignee {
  display: flex;
  align-items: center;
  gap: 12px;
}
.assignee__name {
  margin: 0;
  font-weight: 600;
  font-size: 14px;
}
.assignee__role {
  margin: 2px 0 0;
  font-size: 12px;
}

.info-list {
  margin: 0;
}
.info-list__row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 13px;
}
.info-list__row:last-child {
  border-bottom: none;
}
.info-list__row dt {
  color: var(--color-text-muted);
}
.info-list__row dd {
  margin: 0;
  text-align: right;
  font-weight: 500;
}

.detail__comments-card {
  margin-top: 20px;
}

@media (max-width: 1279px) and (min-width: 768px) {
  .detail__grid {
    grid-template-columns: 1fr;
  }
  .detail__side {
    flex-direction: row;
    flex-wrap: wrap;
  }
  .detail__side > :deep(.card) {
    flex: 1 1 240px;
  }
}
@media (max-width: 767px) {
  .detail__title {
    font-size: 20px;
  }
  .detail__grid {
    grid-template-columns: 1fr;
  }
  .detail__head {
    flex-direction: column;
  }
  .detail__card {
    padding: 16px;
  }
}
</style>