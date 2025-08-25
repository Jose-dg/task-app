import api from './api'
import { Task, CreateTaskRequest, FilterParams, ApiResponse } from '@/types'

export const taskService = {
  async getAllTasks(filters?: FilterParams): Promise<Task[]> {
    const params = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value)
      })
    }
    
    const response = await api.get(`/tasks/all?${params.toString()}`)
    return response.data.response || []
  },

  async getTaskById(id: string): Promise<Task> {
    const response = await api.get(`/tasks/task/${id}`)
    return response.data.response
  },

  async getTasksByUserId(id: string): Promise<Task[]> {
    const response = await api.get(`/tasks/byid/${id}`)
    return response.data.response || []
  },

  async createTask(taskData: CreateTaskRequest): Promise<Task> {
    const response = await api.post('/tasks/create', taskData)
    return response.data.response
  },

  async updateTask(id: string, taskData: Partial<CreateTaskRequest>): Promise<ApiResponse<void>> {
    const response = await api.put(`/tasks/update/${id}`, taskData)
    return response.data
  },

  async deleteTask(id: string): Promise<ApiResponse<void>> {
    const response = await api.delete(`/tasks/delete/${id}`)
    return response.data
  },
}
