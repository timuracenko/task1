import type { RequestPriority, RequestStatus } from '~/types/models'

export const statusOptions: { value: RequestStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'Все статусы' },
  { value: 'open', label: 'Открыта' },
  { value: 'in_progress', label: 'В работе' },
  { value: 'review', label: 'На проверке' },
  { value: 'closed', label: 'Закрыта' }
]

export const priorityOptions: { value: RequestPriority | 'all'; label: string }[] = [
  { value: 'all', label: 'Все приоритеты' },
  { value: 'low', label: 'Низкий' },
  { value: 'medium', label: 'Средний' },
  { value: 'high', label: 'Высокий' },
  { value: 'urgent', label: 'Критический' }
]

export const statusMeta: Record<
  RequestStatus,
  { label: string; color: string; bg: string }
> = {
  open: { label: 'Открыта', color: '#0369a1', bg: '#e0f2fe' },
  in_progress: { label: 'В работе', color: '#7c3aed', bg: '#ede9fe' },
  review: { label: 'На проверке', color: '#b45309', bg: '#fef3c7' },
  closed: { label: 'Закрыта', color: '#065f46', bg: '#d1fae5' }
}

export const priorityMeta: Record<RequestPriority, { label: string; color: string; bg: string }> = {
  low: { label: 'Низкий', color: '#475569', bg: '#f1f5f9' },
  medium: { label: 'Средний', color: '#0369a1', bg: '#e0f2fe' },
  high: { label: 'Высокий', color: '#b45309', bg: '#fef3c7' },
  urgent: { label: 'Критический', color: '#b91c1c', bg: '#fee2e2' }
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(iso))
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(iso))
}

export function initials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}