'use client'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Task, Priority, TaskState } from '@/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { X, Edit, Calendar, Tag, Flag, CheckCircle, Clock, AlertCircle } from 'lucide-react'

interface TaskDetailProps {
  task: Task
  onClose: () => void
  onEdit: () => void
}

export function TaskDetail({ task, onClose, onEdit }: TaskDetailProps) {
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

  const getStateIcon = (state: TaskState) => {
    switch (state) {
      case 'Completa':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'En progreso':
        return <Clock className="h-4 w-4 text-blue-500" />
      case 'Pendiente':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      default:
        return <Calendar className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">{task.name}</CardTitle>
              <CardDescription>
                Detalles de la tarea
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onEdit}>
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Description */}
          {task.description && (
            <div>
              <h3 className="font-medium mb-2">Descripción</h3>
              <p className="text-muted-foreground bg-gray-50 p-3 rounded-lg">
                {task.description}
              </p>
            </div>
          )}

          {/* Task Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Categoría:</span>
                <Badge variant="outline">{task.category}</Badge>
              </div>

              <div className="flex items-center gap-2">
                <Flag className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Prioridad:</span>
                <Badge className={getPriorityColor(task.priority)}>
                  {task.priority}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                {getStateIcon(task.state)}
                <span className="text-sm font-medium">Estado:</span>
                <Badge className={getStateColor(task.state)}>
                  {task.state}
                </Badge>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Fecha límite:</span>
                <span className="text-sm">
                  {format(new Date(task.expectation_date), 'dd MMMM yyyy', { locale: es })}
                </span>
              </div>

              {task.project && (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Proyecto:</span>
                  <Badge variant="outline">{task.project.name}</Badge>
                </div>
              )}

              {task.users_detail && (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Asignado a:</span>
                  <span className="text-sm">
                    {task.users_detail.first_name} {task.users_detail.last_name}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Additional Info */}
          <div className="pt-4 border-t">
            <h3 className="font-medium mb-2">Información adicional</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">ID de la tarea:</span>
                <p className="font-mono text-xs bg-gray-100 p-1 rounded mt-1">
                  {task.id}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Creada:</span>
                <p className="mt-1">
                  {format(new Date(task.expectation_date), 'dd/MM/yyyy', { locale: es })}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cerrar
            </Button>
            <Button onClick={onEdit}>
              <Edit className="h-4 w-4 mr-2" />
              Editar Tarea
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
