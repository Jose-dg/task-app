import api from './api'
import { LoginRequest, RegisterRequest, AuthResponse } from '@/types'

export const authService = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  async requestPasswordReset(email: string): Promise<{ ok: boolean; message: string }> {
    const response = await api.post('/auth/request-password-reset', { email })
    return response.data
  },

  async resetPassword(token: string, newPassword: string): Promise<{ ok: boolean; message: string }> {
    const response = await api.post('/auth/reset-password', { token, newPassword })
    return response.data
  },
}
