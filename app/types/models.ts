export type RequestStatus = 'open' | 'in_progress' | 'review' | 'closed'

export type RequestPriority = 'low' | 'medium' | 'high' | 'urgent'

export type UserRole = 'admin' | 'manager' | 'employee'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatarColor: string
}

export interface TimeEvent {
  id: string
  type: 'created' | 'assigned' | 'status_change' | 'comment' | 'priority_change' | 'attachment'
  title: string
  description?: string
  author: string
  created_at: string
}

export interface RequestComment {
  id: string
  author: User
  text: string
  created_at: string
}

export interface WorkRequest {
  id: string
  number: string
  title: string
  description: string
  status: RequestStatus
  priority: RequestPriority
  assignee?: User
  requester: User
  createdAt: string
  updatedAt: string
  deadline?: string
  department: string
  category: string
  timeline: TimeEvent[]
  comments: RequestComment[]
}

export interface RequestFilters {
  status: RequestStatus | 'all'
  priority: RequestPriority | 'all'
  department: string
  search: string
}