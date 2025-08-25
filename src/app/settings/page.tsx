import { ProtectedLayout } from '@/components/layout/protected-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function SettingsPage() {
  return (
    <ProtectedLayout 
      breadcrumbs={[
        { title: 'TaskMaster', href: '/dashboard' },
        { title: 'Configuración', current: true }
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Configuración</h1>
          <p className="text-muted-foreground">
            Gestiona tu configuración personal
          </p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Configuración del Sistema</CardTitle>
            <CardDescription>
              Funcionalidad en desarrollo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              La configuración del sistema estará disponible próximamente.
            </p>
          </CardContent>
        </Card>
      </div>
    </ProtectedLayout>
  )
}
