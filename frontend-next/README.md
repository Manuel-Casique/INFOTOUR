# 🏥 INFOTOUR - Frontend

Sistema de Gestión de Servicio Médico - Interfaz Web con Next.js

## 📋 Descripción

Aplicación web moderna para la gestión de servicios médicos, construida con Next.js 16 y React 19.

### Funcionalidades

- 🔐 Autenticación de usuarios
- 👥 Gestión de pacientes
- 🩺 Registro de consultas médicas y exámenes ocupacionales
- 💊 Control de inventario de insumos
- 📊 Generación de reportes
- 📋 Historial médico de pacientes

## 🛠️ Tecnologías

- **Next.js**: 16.0.1 (App Router)
- **React**: 19.2.0
- **Tailwind CSS**: 3.4.13
- **SweetAlert2**: 11.26.3 (Alertas y notificaciones)

## 📦 Requisitos del Sistema

- Node.js >= 18.x
- npm >= 9.x

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd frontend-next
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# URL de la API Backend
NEXT_PUBLIC_API=http://127.0.0.1:8000
```

### 4. Iniciar servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:3000`

## 🏗️ Build para Producción

```bash
# Generar build optimizado
npm run build

# Iniciar servidor de producción
npm start
```

## 📁 Estructura del Proyecto

```
frontend-next/
├── src/
│   ├── app/                    # App Router (Next.js 13+)
│   │   ├── auth/              # Páginas de autenticación
│   │   ├── consultas/         # Gestión de chequeos
│   │   ├── historial-medico/  # Historial de pacientes
│   │   ├── inventario/        # Gestión de insumos
│   │   ├── reportes/          # Reportes y estadísticas
│   │   ├── layout.js          # Layout principal
│   │   ├── page.js            # Dashboard/Home
│   │   └── globals.css        # Estilos globales
│   ├── components/            # Componentes reutilizables
│   │   ├── AppShell.jsx       # Shell de la aplicación
│   │   └── Sidebar.jsx        # Barra lateral de navegación
│   ├── hooks/                 # Custom React Hooks
│   │   └── useUser.js         # Hook de autenticación
│   └── lib/                   # Utilidades
│       ├── api.js             # Cliente API
│       └── auth.js            # Gestión de tokens
├── public/                    # Archivos estáticos
│   └── img/                   # Imágenes
└── tailwind.config.js         # Configuración de Tailwind
```

## 🔐 Autenticación

El sistema utiliza autenticación basada en tokens (Laravel Sanctum).

### Flujo de autenticación:

1. Usuario ingresa credenciales en `/auth/login`
2. API retorna token de acceso
3. Token se guarda en `localStorage`
4. Token se incluye en todas las peticiones subsecuentes
5. Hook `useUser` verifica sesión automáticamente

### Protección de rutas:

Las páginas protegidas verifican la sesión usando el hook `useUser`:

```javascript
const { user, loading } = useUser();

if (!user && !loading) {
  router.replace("/auth/login");
}
```

## 📚 Páginas Principales

### Públicas

- `/auth/login` - Inicio de sesión

### Protegidas (requieren autenticación)

- `/` - Dashboard principal
- `/consultas` - Lista de chequeos médicos
- `/consultas/nueva` - Registrar nuevo chequeo
- `/consultas/[id]/editar` - Editar chequeo
- `/historial-medico` - Buscar paciente
- `/historial-medico/[id]` - Ver historial del paciente
- `/inventario` - Gestión de insumos
- `/inventario/nuevo` - Agregar insumo
- `/inventario/[id]/editar` - Editar insumo
- `/reportes` - Reportes y estadísticas

## 🎨 Personalización de Estilos

El proyecto usa Tailwind CSS. Para personalizar:

### Colores

Edita `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: "#DC2626", // Rojo personalizado
        // Agrega más colores
      },
    },
  },
};
```

### Estilos globales

Edita `src/app/globals.css` para estilos base.

## 🧩 Componentes Principales

### AppShell

Wrapper principal que incluye el Sidebar y el contenido.

```javascript
import AppShell from "@/components/AppShell";

export default function Layout({ children }) {
  return <AppShell>{children}</AppShell>;
}
```

### Sidebar

Navegación lateral con menús desplegables.

### useUser Hook

Hook personalizado para gestión de autenticación:

```javascript
const { user, loading, error } = useUser();
```

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar producción
npm start

# Linting
npm run lint
```

## 🌐 Variables de Entorno

| Variable          | Descripción           | Ejemplo                 |
| ----------------- | --------------------- | ----------------------- |
| `NEXT_PUBLIC_API` | URL de la API backend | `http://127.0.0.1:8000` |

**Nota:** Las variables con prefijo `NEXT_PUBLIC_` son accesibles en el cliente.

## 🐛 Troubleshooting

### Error: "Failed to fetch"

- Verifica que la API backend esté corriendo
- Confirma que `NEXT_PUBLIC_API` apunte a la URL correcta
- Revisa CORS en el backend

### Error: "Hydration failed"

- Limpia `.next` y `node_modules/.cache`
- Ejecuta `npm run build` nuevamente

### Estilos no se aplican

```bash
# Regenerar CSS de Tailwind
npm run dev
```

## 📱 Responsive Design

La aplicación está optimizada para:

- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)

## 🚀 Optimizaciones

- ✅ Server-side rendering (SSR) con Next.js
- ✅ Code splitting automático
- ✅ Optimización de imágenes con `next/image`
- ✅ Lazy loading de componentes
- ✅ Caché de peticiones API

## 📄 Licencia

MIT License

## 👨‍💻 Desarrollo

### Agregar nueva página

1. Crea archivo en `src/app/nueva-pagina/page.js`
2. Exporta componente React
3. Agrega ruta en `Sidebar.jsx` si es necesario

### Agregar nueva llamada API

Edita `src/lib/api.js`:

```javascript
export const getNuevoRecurso = () => apiFetch("/api/nuevo-recurso");
```

## 📞 Soporte

Para reportar bugs o solicitar features, abre un issue en el repositorio.
