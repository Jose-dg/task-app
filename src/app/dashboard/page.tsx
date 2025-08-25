import { ProtectedLayout } from '@/components/layout/protected-layout'
import { Dashboard } from '@/components/dashboard/dashboard'

export default function DashboardPage() {
  return (
    <ProtectedLayout 
      breadcrumbs={[
        { title: 'TaskMaster', href: '/dashboard' },
        { title: 'Dashboard', current: true }
      ]}
    >
      <Dashboard />
    </ProtectedLayout>
  )
}
