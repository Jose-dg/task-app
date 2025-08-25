import { format, isValid } from 'date-fns'
import { es } from 'date-fns/locale'

export function formatDate(date: string | Date, formatString = 'dd MMM yyyy'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  
  if (!isValid(dateObj)) {
    return 'Fecha inválida'
  }
  
  return format(dateObj, formatString, { locale: es })
}

export function formatDateTime(date: string | Date): string {
  return formatDate(date, 'dd MMM yyyy HH:mm')
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'Alta':
      return 'bg-red-100 text-red-800'
    case 'Media':
      return 'bg-yellow-100 text-yellow-800'
    case 'Baja':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export function getStateColor(state: string): string {
  switch (state) {
    case 'Completa':
    case 'Completo':
      return 'bg-green-100 text-green-800'
    case 'En progreso':
      return 'bg-blue-100 text-blue-800'
    case 'Pendiente':
      return 'bg-yellow-100 text-yellow-800'
    case 'Diario':
      return 'bg-purple-100 text-purple-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function capitalizeFirstLetter(string: string): string {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase()
}
