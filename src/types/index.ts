export interface User {
  id: string
  email: string
  user_detail_id: string
  first_name: string
  last_name: string
  image_url?: string
}

export interface UserDetail {
  id: string
  first_name: string
  last_name: string
  type_document: string
  number_document: string
  phone: string
  image_url?: string
  user_id: string
}

export interface Task {
  id: string
  name: string
  category: TaskCategory
  description?: string
  priority: Priority
  expectation_date: string
  state: TaskState
  user_detail_id: string
  project_id?: string
  users_detail?: UserDetail
  project?: Project
}

export interface Project {
  id: string
  name: string
  category: ProjectCategory
  description?: string
  priority: Priority
  expectation_date: string
  state: ProjectState
  users_detail?: UserDetail[]
  tasks?: Task[]
}

export type TaskCategory = 
  | 'Trabajo' 
  | 'Personal' 
  | 'Estudio' 
  | 'Finanzas' 
  | 'Salud y bienestar' 
  | 'Viajes' 
  | 'Hogar' 
  | 'Social'

export type ProjectCategory = TaskCategory

export type Priority = 'Alta' | 'Media' | 'Baja'

export type TaskState = 'Diario' | 'Pendiente' | 'En progreso' | 'Completa'

export type ProjectState = 'Diario' | 'Pendiente' | 'En progreso' | 'Completo'

export interface AuthResponse {
  ok: boolean
  message?: string
  response?: {
    id: string
    email: string
  }
  token?: string
  user_detail_id?: string
  imageUrl?: string
  user?: User
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  first_name: string
  last_name: string
  type_document: string
  number_document: string
  phone: string
}

export interface CreateTaskRequest {
  name: string
  category: TaskCategory
  description?: string
  priority: Priority
  expectation_date: string
  state: TaskState
  user_detail_id: string
  project_id?: string
}

export interface CreateProjectRequest {
  name: string
  category: ProjectCategory
  description?: string
  priority: Priority
  expectation_date: string
  state: ProjectState
  user_detail_ids: string[]
}

export interface ApiResponse<T> {
  ok: boolean
  message?: string
  response?: T
  error?: string
}

export interface FilterParams {
  name?: string
  category?: string
  priority?: string
  state?: string
  expectation_date?: string
  first_name?: string
  last_name?: string
  email?: string
}
