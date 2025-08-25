import { ProtectedLayout } from '@/components/layout/protected-layout'
import { ProjectList } from '@/components/projects/project-list'

export default function ProjectsPage() {
  return (
    <ProtectedLayout 
      breadcrumbs={[
        { title: 'TaskMaster', href: '/dashboard' },
        { title: 'Proyectos', current: true }
      ]}
    >
      <ProjectList />
    </ProtectedLayout>
  )
}
