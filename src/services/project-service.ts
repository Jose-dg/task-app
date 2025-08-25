import api from './api'
import { Project, CreateProjectRequest, FilterParams, ApiResponse } from '@/types'

export const projectService = {
  async getAllProjects(filters?: FilterParams): Promise<Project[]> {
    const params = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value)
      })
    }
    
    const response = await api.get(`/projects/all?${params.toString()}`)
    return response.data.response || []
  },

  async getProjectById(id: string): Promise<Project> {
    const response = await api.get(`/projects/projectbyid/${id}`)
    return response.data.response
  },

  async getProjectsByUserId(id: string): Promise<Project[]> {
    const response = await api.get(`/projects/projectsbyuserid/${id}`)
    return response.data || []
  },

  async createProject(projectData: CreateProjectRequest): Promise<Project> {
    const response = await api.post('/projects/create', projectData)
    return response.data.response
  },

  async updateProject(id: string, projectData: Partial<CreateProjectRequest>): Promise<ApiResponse<void>> {
    const response = await api.put(`/projects/update/${id}`, projectData)
    return response.data
  },

  async deleteProject(id: string): Promise<ApiResponse<void>> {
    const response = await api.delete(`/projects/delete/${id}`)
    return response.data
  },
}
