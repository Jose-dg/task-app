'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAuthStore } from '@/store/auth-store'
import { useTaskStore } from '@/store/task-store'
import { taskService } from '@/services/task-service'
import { Task, TaskCategory, Priority, TaskState } from '@/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Plus, Search, Filter, Edit, Trash2, Eye } from 'lucide-react'
import { TaskForm } from './task-form'
import { TaskDetail } from './task-detail'

export function TaskList() {
  const { user } = useAuthStore()
  const { 
    filteredTasks, 
    setTasks, 
    setFilters, 
    applyFilters, 
    deleteTask,
    setSelectedTask,
    selectedTask 
  } = useTaskStore()
  const [isLoading, setIsLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [showDetail, setShowDetail] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const loadTasks = async () => {
      if (user?.user_detail_id) {
        try {
          const tasks = await taskService.getTasksByUserId(user.user_detail_id)
          setTasks(tasks)
        } catch (error) {
          console.error('Error loading tasks:', error)
        } finally {
          setIsLoading(false)
        }
      }
    }

    loadTasks()
  }, [user, setTasks])

  useEffect(() => {
    if (searchTerm) {
      setFilters({ name: searchTerm })
    } else {
      setFilters({})
    }
    applyFilters()
  }, [searchTerm, setFilters, applyFilters])

  const handleFilterChange = (key: string, value: string) => {
    if (value) {
      setFilters({ [key]: value })
    } else {
      setFilters({})
    }
    applyFilters()
  }

  const handleDeleteTask = async (taskId: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      try {
        await taskService.deleteTask(taskId)
        deleteTask(taskId)
      } catch (error) {
        console.error('Error deleting task:', error)
      }
    }
  }

  const handleViewTask = (task: Task) => {
    setSelectedTask(task)
    setShowDetail(true)
  }

  const handleEditTask = (task: Task) => {
    setSelectedTask(task)
    setShowForm(true)
  }

  const getPriorityColor = (priority: Priority) => {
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

  const getStateColor = (state: TaskState) => {
    switch (state) {
      case 'Completa':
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Cargando tareas...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tareas</h1>
          <p className="text-muted-foreground">
            Gestiona todas tus tareas y actividades
          </p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Nueva Tarea
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtros
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar tareas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select onValueChange={(value) => handleFilterChange('category', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Todas las categorías</SelectItem>
                <SelectItem value="Trabajo">Trabajo</SelectItem>
                <SelectItem value="Personal">Personal</SelectItem>
                <SelectItem value="Estudio">Estudio</SelectItem>
                <SelectItem value="Finanzas">Finanzas</SelectItem>
                <SelectItem value="Salud y bienestar">Salud y bienestar</SelectItem>
                <SelectItem value="Viajes">Viajes</SelectItem>
                <SelectItem value="Hogar">Hogar</SelectItem>
                <SelectItem value="Social">Social</SelectItem>
              </SelectContent>
            </Select>

            <Select onValueChange={(value) => handleFilterChange('priority', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Prioridad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Todas las prioridades</SelectItem>
                <SelectItem value="Alta">Alta</SelectItem>
                <SelectItem value="Media">Media</SelectItem>
                <SelectItem value="Baja">Baja</SelectItem>
              </SelectContent>
            </Select>

            <Select onValueChange={(value) => handleFilterChange('state', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Todos los estados</SelectItem>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
                <SelectItem value="En progreso">En progreso</SelectItem>
                <SelectItem value="Completa">Completa</SelectItem>
                <SelectItem value="Diario">Diario</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTasks.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-muted-foreground text-lg">
              {searchTerm || Object.keys(useTaskStore.getState().filters).length > 0
                ? 'No se encontraron tareas con los filtros aplicados'
                : 'No hay tareas creadas aún'}
            </p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => setShowForm(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Crear primera tarea
            </Button>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <Card key={task.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg line-clamp-2">{task.name}</CardTitle>
                    <CardDescription className="mt-2">
                      {task.description && (
                        <p className="line-clamp-2 mb-2">{task.description}</p>
                      )}
                      <p className="text-sm">
                        Fecha límite: {format(new Date(task.expectation_date), 'dd MMM yyyy', { locale: es })}
                      </p>
                    </CardDescription>
                  </div>
                  <div className="flex gap-1 ml-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleViewTask(task)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEditTask(task)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge className={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                  <Badge className={getStateColor(task.state)}>
                    {task.state}
                  </Badge>
                  <Badge variant="outline">
                    {task.category}
                  </Badge>
                </div>
                {task.project && (
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-sm text-muted-foreground">
                      Proyecto: {task.project.name}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm
          task={selectedTask}
          onClose={() => {
            setShowForm(false)
            setSelectedTask(null)
          }}
          onSuccess={() => {
            setShowForm(false)
            setSelectedTask(null)
          }}
        />
      )}

      {/* Task Detail Modal */}
      {showDetail && selectedTask && (
        <TaskDetail
          task={selectedTask}
          onClose={() => {
            setShowDetail(false)
            setSelectedTask(null)
          }}
          onEdit={() => {
            setShowDetail(false)
            setShowForm(true)
          }}
        />
      )}
    </div>
  )
}
