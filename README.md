# TaskMaster Frontend

Una aplicación web moderna para gestión de tareas y proyectos, construida con Next.js, TypeScript, Tailwind CSS y shadcn/ui.

## 🚀 Características

- **Autenticación JWT**: Sistema completo de registro, login y gestión de sesiones
- **Gestión de Tareas**: Crear, editar, eliminar y organizar tareas por categorías y prioridades
- **Gestión de Proyectos**: Organizar tareas en proyectos colaborativos
- **Dashboard Interactivo**: Vista general con estadísticas y tareas recientes
- **Filtros Avanzados**: Búsqueda y filtrado por múltiples criterios
- **Interfaz Moderna**: Diseño responsive con shadcn/ui
- **Estado Global**: Gestión de estado con Zustand
- **TypeScript**: Tipado completo para mejor desarrollo

## 🛠️ Tecnologías

- **Framework**: Next.js 15 con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Estado**: Zustand
- **Formularios**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Fechas**: date-fns
- **Iconos**: Lucide React

## 📦 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd task-app
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   Crear un archivo `.env.local` en la raíz del proyecto:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3001
   ```

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 🏗️ Estructura del Proyecto

```
src/
├── app/                    # Páginas de Next.js App Router
│   ├── dashboard/         # Dashboard principal
│   ├── login/            # Página de login
│   ├── register/         # Página de registro
│   ├── tasks/            # Gestión de tareas
│   ├── projects/         # Gestión de proyectos
│   ├── users/            # Gestión de usuarios
│   └── settings/         # Configuración
├── components/           # Componentes React
│   ├── auth/            # Componentes de autenticación
│   ├── dashboard/       # Componentes del dashboard
│   ├── tasks/           # Componentes de tareas
│   ├── projects/        # Componentes de proyectos
│   ├── layout/          # Layouts y navegación
│   └── ui/              # Componentes UI de shadcn
├── services/            # Servicios de API
├── store/               # Stores de Zustand
└── types/               # Tipos TypeScript
```

## 🔧 Configuración

### Variables de Entorno

- `NEXT_PUBLIC_API_URL`: URL del backend TaskMaster (por defecto: http://localhost:3001)

### Scripts Disponibles

- `npm run dev`: Ejecuta el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm run start`: Ejecuta la aplicación en modo producción
- `npm run lint`: Ejecuta el linter

## 📱 Funcionalidades

### Autenticación
- Registro de usuarios con validación
- Login con JWT
- Gestión de sesiones persistentes
- Logout automático

### Dashboard
- Estadísticas de tareas y proyectos
- Tareas recientes
- Proyectos activos
- Vista general del progreso

### Gestión de Tareas
- Crear, editar y eliminar tareas
- Asignar categorías y prioridades
- Establecer fechas límite
- Filtrar y buscar tareas
- Asignar tareas a proyectos

### Gestión de Proyectos
- Crear y gestionar proyectos
- Asignar usuarios a proyectos
- Ver tareas asociadas
- Seguimiento del progreso

## 🎨 Componentes UI

La aplicación utiliza shadcn/ui para componentes consistentes y accesibles:

- **Cards**: Para mostrar información organizada
- **Buttons**: Con variantes y estados
- **Forms**: Con validación y manejo de errores
- **Modals**: Para formularios y detalles
- **Badges**: Para estados y categorías
- **Select**: Para opciones y filtros
- **Input**: Con validación y estilos

## 🔐 Seguridad

- Autenticación JWT con interceptores automáticos
- Validación de formularios con Zod
- Protección de rutas con layout protegido
- Manejo seguro de tokens

## 📊 Estado Global

### Auth Store
- Gestión de usuario autenticado
- Token JWT
- Estado de autenticación
- Funciones de login/logout

### Task Store
- Lista de tareas
- Filtros aplicados
- Tareas filtradas
- Operaciones CRUD

### Project Store
- Lista de proyectos
- Filtros aplicados
- Proyectos filtrados
- Operaciones CRUD

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conectar repositorio a Vercel
2. Configurar variables de entorno
3. Desplegar automáticamente

### Otros Proveedores
- Netlify
- Railway
- Heroku

## 🤝 Contribución

1. Fork el repositorio
2. Crear una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Crear un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT.

## 🆘 Soporte

Para soporte técnico o preguntas:
- Crear un issue en GitHub
- Contactar al equipo de desarrollo

---

**TaskMaster Frontend** - Gestión moderna de tareas y proyectos
