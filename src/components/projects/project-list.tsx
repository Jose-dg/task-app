'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAuthStore } from '@/store/auth-store'
import { useProjectStore } from '@/store/project-store'
import { projectService } from '@/services/project-service'
import { Project, ProjectCategory, Priority, ProjectState } from '@/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Plus, Search, Filter, Edit, Trash2, Eye, Users } from 'lucide-react'

export function ProjectList() {
  const { user } = useAuthStore()
  const { 
    filteredProjects, 
    setProjects, 
    setFilters, 
    applyFilters, 
    deleteProject,
    setSelectedProject,
    selectedProject 
  } = useProjectStore()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const loadProjects = async () => {
      if (user?.user_detail_id) {
        try {
          const projects = await projectService.getProjectsByUserId(user.user_detail_id)
          setProjects(projects)
        } catch (error) {
          console.error('Error loading projects:', error)
        } finally {
          setIsLoading(false)
        }
      }
    }

    loadProjects()
  }, [user, setProjects])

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

  const handleDeleteProject = async (projectId: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este proyecto?')) {
      try {
        await projectService.deleteProject(projectId)
        deleteProject(projectId)
      } catch (error) {
        console.error('Error deleting project:', error)
      }
    }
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

  const getStateColor = (state: ProjectState) => {
    switch (state) {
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Cargando proyectos...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Proyectos</h1>
          <p className="text-muted-foreground">
            Gestiona todos tus proyectos y colaboraciones
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Proyecto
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
                placeholder="Buscar proyectos..."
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
                <SelectItem value="Completo">Completo</SelectItem>
                <SelectItem value="Diario">Diario</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-muted-foreground text-lg">
              {searchTerm || Object.keys(useProjectStore.getState().filters).length > 0
                ? 'No se encontraron proyectos con los filtros aplicados'
                : 'No hay proyectos creados aún'}
            </p>
            <Button 
              variant="outline" 
              className="mt-4"
            >
              <Plus className="h-4 w-4 mr-2" />
              Crear primer proyecto
            </Button>
          </div>
        ) : (
          filteredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg line-clamp-2">{project.name}</CardTitle>
                    <CardDescription className="mt-2">
                      {project.description && (
                        <p className="line-clamp-2 mb-2">{project.description}</p>
                      )}
                      <p className="text-sm">
                        Fecha límite: {format(new Date(project.expectation_date), 'dd MMM yyyy', { locale: es })}
                      </p>
                    </CardDescription>
                  </div>
                  <div className="flex gap-1 ml-2">
                    <Button
                      size="sm"
                      variant="ghost"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteProject(project.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge className={getPriorityColor(project.priority)}>
                    {project.priority}
                  </Badge>
                  <Badge className={getStateColor(project.state)}>
                    {project.state}
                  </Badge>
                  <Badge variant="outline">
                    {project.category}
                  </Badge>
                </div>
                
                {project.users_detail && project.users_detail.length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{project.users_detail.length} miembro{project.users_detail.length !== 1 ? 's' : ''}</span>
                  </div>
                )}

                {project.tasks && project.tasks.length > 0 && (
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-sm text-muted-foreground">
                      {project.tasks.length} tarea{project.tasks.length !== 1 ? 's' : ''} en el proyecto
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
