import { create } from 'zustand'
import { Task, FilterParams } from '@/types'

interface TaskState {
  tasks: Task[]
  filteredTasks: Task[]
  selectedTask: Task | null
  filters: FilterParams
  isLoading: boolean
  setTasks: (tasks: Task[]) => void
  addTask: (task: Task) => void
  updateTask: (task: Task) => void
  deleteTask: (taskId: string) => void
  setSelectedTask: (task: Task | null) => void
  setFilters: (filters: FilterParams) => void
  clearFilters: () => void
  setLoading: (loading: boolean) => void
  applyFilters: () => void
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  filteredTasks: [],
  selectedTask: null,
  filters: {},
  isLoading: false,
  setTasks: (tasks: Task[]) =>
    set({ tasks, filteredTasks: tasks }),
  addTask: (task: Task) =>
    set((state) => ({
      tasks: [...state.tasks, task],
      filteredTasks: [...state.filteredTasks, task],
    })),
  updateTask: (task: Task) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === task.id ? task : t)),
      filteredTasks: state.filteredTasks.map((t) => (t.id === task.id ? task : t)),
    })),
  deleteTask: (taskId: string) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== taskId),
      filteredTasks: state.filteredTasks.filter((t) => t.id !== taskId),
    })),
  setSelectedTask: (task: Task | null) => set({ selectedTask: task }),
  setFilters: (filters: FilterParams) => set({ filters }),
  clearFilters: () => set({ filters: {}, filteredTasks: get().tasks }),
  setLoading: (loading: boolean) => set({ isLoading: loading }),
  applyFilters: () => {
    const { tasks, filters } = get()
    let filtered = tasks

    if (filters.name) {
      filtered = filtered.filter((task) =>
        task.name.toLowerCase().includes(filters.name!.toLowerCase())
      )
    }

    if (filters.category) {
      filtered = filtered.filter((task) => task.category === filters.category)
    }

    if (filters.priority) {
      filtered = filtered.filter((task) => task.priority === filters.priority)
    }

    if (filters.state) {
      filtered = filtered.filter((task) => task.state === filters.state)
    }

    if (filters.expectation_date) {
      filtered = filtered.filter((task) =>
        task.expectation_date.includes(filters.expectation_date!)
      )
    }

    set({ filteredTasks: filtered })
  },
}))
