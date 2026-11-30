<script setup lang="ts">
import type { RequestComment } from '~/types/models'
import { formatDateTime } from '~/utils/labels'

const props = defineProps<{
  comments: RequestComment[]
}>()

const emit = defineEmits<{
  (e: 'add', text: string): void
}>()

const draft = ref('')

function submit() {
  const text = draft.value.trim()
  if (!text) return
  emit('add', text)
  draft.value = ''
}
</script>

<template>
  <div class="comments">
    <ul v-if="comments.length" class="comments__list">
      <li v-for="comment in comments" :key="comment.id" class="comment">
        <UiAvatar :name="comment.author.name" :color="comment.author.avatarColor" size="sm" />
        <div class="comment__body">
          <div class="comment__head">
            <span class="comment__author">{{ comment.author.name }}</span>
            <span class="comment__date text-muted">{{ formatDateTime(comment.created_at) }}</span>
          </div>
          <p class="comment__text">{{ comment.text }}</p>
        </div>
      </li>
    </ul>
    <p v-else class="comments__none text-muted">Комментариев пока нет.</p>

    <form class="comments__form" @submit.prevent="submit">
      <label class="sr-only" for="new-comment">Новый комментарий</label>
      <textarea
        id="new-comment"
        v-model="draft"
        class="comments__input"
        rows="3"
        placeholder="Написать комментарий…"
      ></textarea>
      <div class="comments__actions">
        <UiButton type="submit" size="sm" :disabled="!draft.trim()">Отправить</UiButton>
      </div>
    </form>
  </div>
</template>

<style scoped>
.comments__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.comment {
  display: flex;
  gap: 12px;
}
.comment__body {
  flex: 1;
  min-width: 0;
}
.comment__head {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.comment__author {
  font-weight: 600;
  font-size: 14px;
}
.comment__date {
  font-size: 12px;
}
.comment__text {
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--color-text-secondary);
  white-space: pre-wrap;
  word-break: break-word;
}
.comments__none {
  font-size: 14px;
}
.comments__form {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--color-border);
}
.comments__input {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--color-radius-sm);
  background: var(--color-surface);
  font-family: inherit;
  font-size: 14px;
  resize: vertical;
  color: var(--color-text);
}
.comments__input:focus-visible {
  border-color: var(--color-primary);
  box-shadow: var(--focus-ring);
  outline: none;
}
.comments__actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}
</style>