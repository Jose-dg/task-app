import { ProtectedLayout } from '@/components/layout/protected-layout'
import { TaskList } from '@/components/tasks/task-list'

export default function TasksPage() {
  return (
    <ProtectedLayout 
      breadcrumbs={[
        { title: 'TaskMaster', href: '/dashboard' },
        { title: 'Tareas', current: true }
      ]}
    >
      <TaskList />
    </ProtectedLayout>
  )
}
