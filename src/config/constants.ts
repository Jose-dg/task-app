export const APP_CONFIG = {
  name: 'TaskMaster',
  description: 'Gestión moderna de tareas y proyectos',
  version: '1.0.0',
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
    timeout: 10000,
  },
  auth: {
    tokenKey: 'auth-storage',
    refreshTokenKey: 'refresh-token',
  },
  pagination: {
    defaultPageSize: 10,
    maxPageSize: 100,
  },
} as const

export const TASK_CATEGORIES = [
  'Trabajo',
  'Personal',
  'Estudio',
  'Finanzas',
  'Salud y bienestar',
  'Viajes',
  'Hogar',
  'Social',
] as const

export const PRIORITIES = ['Alta', 'Media', 'Baja'] as const

export const TASK_STATES = ['Diario', 'Pendiente', 'En progreso', 'Completa'] as const

export const PROJECT_STATES = ['Diario', 'Pendiente', 'En progreso', 'Completo'] as const

export const DOCUMENT_TYPES = [
  { value: 'CC', label: 'Cédula de Ciudadanía' },
  { value: 'CE', label: 'Cédula de Extranjería' },
  { value: 'TI', label: 'Tarjeta de Identidad' },
  { value: 'PP', label: 'Pasaporte' },
] as const
