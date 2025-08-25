import { ProtectedLayout } from '@/components/layout/protected-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function UsersPage() {
  return (
    <ProtectedLayout 
      breadcrumbs={[
        { title: 'TaskMaster', href: '/dashboard' },
        { title: 'Usuarios', current: true }
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Usuarios</h1>
          <p className="text-muted-foreground">
            Gestiona los usuarios del sistema
          </p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Gestión de Usuarios</CardTitle>
            <CardDescription>
              Funcionalidad en desarrollo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              La gestión de usuarios estará disponible próximamente.
            </p>
          </CardContent>
        </Card>
      </div>
    </ProtectedLayout>
  )
}
