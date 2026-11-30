import type { RequestFilters, RequestPriority, RequestStatus, WorkRequest } from '~/types/models'
import { mockRequests } from '~/utils/mockData'

interface RequestState {
  requests: WorkRequest[]
  loading: boolean
  error: string | null
  filters: RequestFilters
}

/**
 * Reactive store for the request list with mock data.
 * Exposes loading, empty, error and filtered states for the demo scenarios.
 */
export function useRequests() {
  const state = useState<RequestState>('requests:state', () => ({
    requests: [],
    loading: false,
    error: null as string | null,
    filters: {
      status: 'all' as RequestStatus | 'all',
      priority: 'all' as RequestPriority | 'all',
      department: 'all',
      search: ''
    }
  }))

  const requests = computed(() => state.value.requests)
  const loading = computed(() => state.value.loading)
  const error = computed(() => state.value.error)
  const filters = computed(() => state.value.filters)

  const filteredRequests = computed<WorkRequest[]>(() => {
    const f = state.value.filters
    return state.value.requests.filter((r) => {
      if (f.status !== 'all' && r.status !== f.status) return false
      if (f.priority !== 'all' && r.priority !== f.priority) return false
      if (f.department !== 'all' && r.department !== f.department) return false
      if (f.search) {
        const q = f.search.toLowerCase()
        const haystack = `${r.title} ${r.number} ${r.requester.name}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  })

  const isEmpty = computed(() => !state.value.loading && !state.value.error && filteredRequests.value.length === 0)

  function setFilter<K extends keyof RequestFilters>(key: K, value: RequestFilters[K]) {
    state.value.filters[key] = value
    state.value.filters = { ...state.value.filters }
  }

  function setFilters(next: RequestFilters) {
    state.value.filters = { ...next }
  }

  function resetFilters() {
    state.value.filters = {
      status: 'all',
      priority: 'all',
      department: 'all',
      search: ''
    }
  }

  /**
   * Simulates fetching. `fail` forces the error state to demonstrate the error scenario.
   */
  async function fetchRequests(opts: { fail?: boolean; delay?: number } = {}) {
    state.value.loading = true
    state.value.error = null
    try {
      await new Promise((resolve) => setTimeout(resolve, opts.delay ?? 600))
      if (opts.fail) {
        throw new Error('Не удалось загрузить заявки. Сервер временно недоступен.')
      }
      state.value.requests = mockRequests
    } catch (e) {
      state.value.error = e instanceof Error ? e.message : 'Произошла неизвестная ошибка'
    } finally {
      state.value.loading = false
    }
  }

  async function findByNumber(number: string): Promise<WorkRequest | undefined> {
    if (state.value.requests.length === 0) {
      await fetchRequests()
    }
    return state.value.requests.find((r) => r.number === number || r.id === number)
  }

  function getById(id: string): WorkRequest | undefined {
    return state.value.requests.find((r) => r.id === id || r.number === id)
  }

  return {
    requests,
    filteredRequests,
    loading,
    error,
    isEmpty,
    filters,
    setFilter,
    setFilters,
    resetFilters,
    fetchRequests,
    findByNumber,
    getById
  }
}