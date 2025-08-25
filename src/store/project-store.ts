import { create } from 'zustand'
import { Project, FilterParams } from '@/types'

interface ProjectState {
  projects: Project[]
  filteredProjects: Project[]
  selectedProject: Project | null
  filters: FilterParams
  isLoading: boolean
  setProjects: (projects: Project[]) => void
  addProject: (project: Project) => void
  updateProject: (project: Project) => void
  deleteProject: (projectId: string) => void
  setSelectedProject: (project: Project | null) => void
  setFilters: (filters: FilterParams) => void
  clearFilters: () => void
  setLoading: (loading: boolean) => void
  applyFilters: () => void
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  filteredProjects: [],
  selectedProject: null,
  filters: {},
  isLoading: false,
  setProjects: (projects: Project[]) =>
    set({ projects, filteredProjects: projects }),
  addProject: (project: Project) =>
    set((state) => ({
      projects: [...state.projects, project],
      filteredProjects: [...state.filteredProjects, project],
    })),
  updateProject: (project: Project) =>
    set((state) => ({
      projects: state.projects.map((p) => (p.id === project.id ? project : p)),
      filteredProjects: state.filteredProjects.map((p) => (p.id === project.id ? project : p)),
    })),
  deleteProject: (projectId: string) =>
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== projectId),
      filteredProjects: state.filteredProjects.filter((p) => p.id !== projectId),
    })),
  setSelectedProject: (project: Project | null) => set({ selectedProject: project }),
  setFilters: (filters: FilterParams) => set({ filters }),
  clearFilters: () => set({ filters: {}, filteredProjects: get().projects }),
  setLoading: (loading: boolean) => set({ isLoading: loading }),
  applyFilters: () => {
    const { projects, filters } = get()
    let filtered = projects

    if (filters.name) {
      filtered = filtered.filter((project) =>
        project.name.toLowerCase().includes(filters.name!.toLowerCase())
      )
    }

    if (filters.category) {
      filtered = filtered.filter((project) => project.category === filters.category)
    }

    if (filters.priority) {
      filtered = filtered.filter((project) => project.priority === filters.priority)
    }

    if (filters.state) {
      filtered = filtered.filter((project) => project.state === filters.state)
    }

    set({ filteredProjects: filtered })
  },
}))
