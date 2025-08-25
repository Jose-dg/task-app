'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store/auth-store'
import { useTaskStore } from '@/store/task-store'
import { useProjectStore } from '@/store/project-store'
import { taskService } from '@/services/task-service'
import { projectService } from '@/services/project-service'
import { Task, Project, TaskState, ProjectState } from '@/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Plus, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export function Dashboard() {
  const { user } = useAuthStore()
  const { setTasks, filteredTasks } = useTaskStore()
  const { setProjects, filteredProjects } = useProjectStore()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      if (user?.user_detail_id) {
        try {
          const [tasks, projects] = await Promise.all([
            taskService.getTasksByUserId(user.user_detail_id),
            projectService.getProjectsByUserId(user.user_detail_id)
          ])
          
          setTasks(tasks)
          setProjects(projects)
        } catch (error) {
          console.error('Error loading dashboard data:', error)
        } finally {
          setIsLoading(false)
        }
      }
    }

    loadData()
  }, [user, setTasks, setProjects])

  const getPriorityColor = (priority: string) => {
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

  const getStateIcon = (state: TaskState | ProjectState) => {
    switch (state) {
      case 'Completa':
      case 'Completo':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'En progreso':
        return <Clock className="h-4 w-4 text-blue-500" />
      case 'Pendiente':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      default:
        return <Calendar className="h-4 w-4 text-gray-500" />
    }
  }

  const recentTasks = filteredTasks.slice(0, 5)
  const recentProjects = filteredProjects.slice(0, 3)

  const stats = {
    totalTasks: filteredTasks.length,
    completedTasks: filteredTasks.filter(task => task.state === 'Completa').length,
    pendingTasks: filteredTasks.filter(task => task.state === 'Pendiente').length,
    totalProjects: filteredProjects.length,
    activeProjects: filteredProjects.filter(project => project.state === 'En progreso').length,
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Cargando dashboard...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          ¡Bienvenido, {user?.first_name}!
        </h1>
        <p className="text-blue-100">
          Aquí tienes un resumen de tus tareas y proyectos
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tareas</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTasks}</div>
            <p className="text-xs text-muted-foreground">
              {stats.completedTasks} completadas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tareas Pendientes</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingTasks}</div>
            <p className="text-xs text-muted-foreground">
              Requieren atención
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Proyectos</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalProjects}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeProjects} activos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Proyectos Activos</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeProjects}</div>
            <p className="text-xs text-muted-foreground">
              En progreso
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Tasks and Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tasks */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Tareas Recientes</CardTitle>
                <CardDescription>
                  Tus tareas más recientes
                </CardDescription>
              </div>
              <Link href="/tasks">
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Nueva Tarea
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTasks.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  No hay tareas recientes
                </p>
              ) : (
                recentTasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getStateIcon(task.state)}
                      <div>
                        <p className="font-medium">{task.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {task.category} • {format(new Date(task.expectation_date), 'dd MMM', { locale: es })}
                        </p>
                      </div>
                    </div>
                    <Badge className={getPriorityColor(task.priority)}>
                      {task.priority}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Proyectos Recientes</CardTitle>
                <CardDescription>
                  Tus proyectos más recientes
                </CardDescription>
              </div>
              <Link href="/projects">
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Nuevo Proyecto
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProjects.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  No hay proyectos recientes
                </p>
              ) : (
                recentProjects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getStateIcon(project.state)}
                      <div>
                        <p className="font-medium">{project.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {project.category} • {format(new Date(project.expectation_date), 'dd MMM', { locale: es })}
                        </p>
                      </div>
                    </div>
                    <Badge className={getPriorityColor(project.priority)}>
                      {project.priority}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
