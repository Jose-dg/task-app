'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuthStore } from '@/store/auth-store'
import { useTaskStore } from '@/store/task-store'
import { useProjectStore } from '@/store/project-store'
import { taskService } from '@/services/task-service'
import { projectService } from '@/services/project-service'
import { Task, CreateTaskRequest, TaskCategory, Priority, TaskState } from '@/types'
import { X } from 'lucide-react'

const taskSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  category: z.string().min(1, 'Selecciona una categoría'),
  description: z.string().optional(),
  priority: z.string().min(1, 'Selecciona una prioridad'),
  expectation_date: z.string().min(1, 'La fecha es requerida'),
  state: z.string().min(1, 'Selecciona un estado'),
  project_id: z.string().optional(),
})

interface TaskFormProps {
  task?: Task | null
  onClose: () => void
  onSuccess: () => void
}

export function TaskForm({ task, onClose, onSuccess }: TaskFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [projects, setProjects] = useState<any[]>([])
  const { user } = useAuthStore()
  const { addTask, updateTask } = useTaskStore()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CreateTaskRequest>({
    resolver: zodResolver(taskSchema),
    defaultValues: task ? {
      name: task.name,
      category: task.category,
      description: task.description || '',
      priority: task.priority,
      expectation_date: task.expectation_date.split('T')[0],
      state: task.state,
      project_id: task.project_id || '',
    } : {
      state: 'Pendiente',
      priority: 'Media',
    }
  })

  useEffect(() => {
    const loadProjects = async () => {
      if (user?.user_detail_id) {
        try {
          const userProjects = await projectService.getProjectsByUserId(user.user_detail_id)
          setProjects(userProjects)
        } catch (error) {
          console.error('Error loading projects:', error)
        }
      }
    }

    loadProjects()
  }, [user])

  const onSubmit = async (data: CreateTaskRequest) => {
    if (!user?.user_detail_id) return

    setIsLoading(true)
    setError('')

    try {
      const taskData = {
        ...data,
        user_detail_id: user.user_detail_id,
      }

      if (task) {
        // Update existing task
        await taskService.updateTask(task.id, taskData)
        const updatedTask = { ...task, ...taskData }
        updateTask(updatedTask)
      } else {
        // Create new task
        const newTask = await taskService.createTask(taskData)
        addTask(newTask)
      }

      onSuccess()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar la tarea')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{task ? 'Editar Tarea' : 'Nueva Tarea'}</CardTitle>
              <CardDescription>
                {task ? 'Modifica los detalles de la tarea' : 'Crea una nueva tarea'}
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nombre *</label>
              <Input
                {...register('name')}
                placeholder="Nombre de la tarea"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Categoría *</label>
                <Select onValueChange={(value) => setValue('category', value)} defaultValue={task?.category}>
                  <SelectTrigger className={errors.category ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Selecciona una categoría" />
                  </SelectTrigger>
                  <SelectContent>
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
                {errors.category && (
                  <p className="text-sm text-red-500">{errors.category.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Prioridad *</label>
                <Select onValueChange={(value) => setValue('priority', value)} defaultValue={task?.priority || 'Media'}>
                  <SelectTrigger className={errors.priority ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Selecciona una prioridad" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Alta">Alta</SelectItem>
                    <SelectItem value="Media">Media</SelectItem>
                    <SelectItem value="Baja">Baja</SelectItem>
                  </SelectContent>
                </Select>
                {errors.priority && (
                  <p className="text-sm text-red-500">{errors.priority.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Fecha límite *</label>
                <Input
                  {...register('expectation_date')}
                  type="date"
                  className={errors.expectation_date ? 'border-red-500' : ''}
                />
                {errors.expectation_date && (
                  <p className="text-sm text-red-500">{errors.expectation_date.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Estado *</label>
                <Select onValueChange={(value) => setValue('state', value)} defaultValue={task?.state || 'Pendiente'}>
                  <SelectTrigger className={errors.state ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Selecciona un estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pendiente">Pendiente</SelectItem>
                    <SelectItem value="En progreso">En progreso</SelectItem>
                    <SelectItem value="Completa">Completa</SelectItem>
                    <SelectItem value="Diario">Diario</SelectItem>
                  </SelectContent>
                </Select>
                {errors.state && (
                  <p className="text-sm text-red-500">{errors.state.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Proyecto (opcional)</label>
              <Select onValueChange={(value) => setValue('project_id', value)} defaultValue={task?.project_id}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un proyecto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Sin proyecto</SelectItem>
                  {projects.map((project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Descripción</label>
              <Textarea
                {...register('description')}
                placeholder="Descripción de la tarea (opcional)"
                rows={3}
              />
            </div>

            {error && (
              <div className="text-sm text-red-500 text-center">{error}</div>
            )}

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Guardando...' : (task ? 'Actualizar' : 'Crear')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
