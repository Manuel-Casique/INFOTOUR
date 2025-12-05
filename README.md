# 🏥 INFOTOUR - Sistema de Gestión de Servicio Médico

Sistema integral para la gestión de servicios médicos, desarrollado con arquitectura moderna de API REST y aplicación web.

## 📋 Descripción General

**INFOTOUR** es una solución completa para la gestión de servicios médicos que incluye:

- 🔐 **Autenticación segura** con tokens (Laravel Sanctum)
- 👥 **Gestión de pacientes** y personas
- 🩺 **Registro de chequeos médicos** (normales y ocupacionales)
- 💊 **Control de inventario** de insumos médicos con alertas de stock bajo
- 📊 **Generación de reportes** de morbilidad y consumo
- 📋 **Historial médico** completo de pacientes
- 📈 **Dashboard** con estadísticas y gráficos

## 🏗️ Arquitectura del Proyecto

El proyecto está dividido en dos componentes principales:

```
INFOTOUR-1/
├── infotour-api/          # Backend - API REST con Laravel 12
└── frontend-next/         # Frontend - Aplicación web con Next.js 16
```

### Backend (API)

- **Framework**: Laravel 12
- **PHP**: 8.2+
- **Base de Datos**: SQLite (desarrollo) / MySQL (producción)
- **Autenticación**: Laravel Sanctum
- **Documentación**: [Ver README del API](./infotour-api/README.md)

### Frontend (Web App)

- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.0
- **Estilos**: Tailwind CSS 3.4
- **Notificaciones**: SweetAlert2
- **Documentación**: [Ver README del Frontend](./frontend-next/README.md)

## 🚀 Inicio Rápido

### Requisitos Previos

- **PHP** >= 8.2
- **Composer**
- **Node.js** >= 18.x
- **npm** >= 9.x
- **SQLite3** o **MySQL**

### Instalación Completa

#### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd INFOTOUR-1
```

#### 2. Configurar el Backend (API)

```bash
cd infotour-api

# Instalar dependencias
composer install

# Configurar variables de entorno
copy .env.example .env

# Generar clave de aplicación
php artisan key:generate

# Crear base de datos SQLite
type nul > database\database.sqlite

# Ejecutar migraciones y seeders
php artisan migrate
php artisan db:seed

# Iniciar servidor
php artisan serve
```

El API estará disponible en: `http://127.0.0.1:8000`

#### 3. Configurar el Frontend

```bash
cd ../frontend-next

# Instalar dependencias
npm install

# Configurar variables de entorno
# Crear archivo .env.local con:
# NEXT_PUBLIC_API=http://127.0.0.1:8000

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación web estará disponible en: `http://localhost:3000`

### Credenciales de Prueba

Después de ejecutar los seeders:

```
Usuario: admin
Contraseña: password
```

## 📚 Funcionalidades Principales

### 👥 Gestión de Pacientes

- Registro de pacientes con información completa
- Búsqueda y filtrado avanzado
- Historial médico detallado
- Tipos de documento: DNI, Carnet de Extranjería, Pasaporte

### 🩺 Chequeos Médicos

- **Chequeos Normales**: Consultas médicas regulares
- **Chequeos Ocupacionales**: Exámenes médicos laborales
- Registro de diagnósticos (CIE-10)
- Asignación de insumos utilizados
- Actualización automática de inventario

### 💊 Inventario de Insumos

- Control de stock en tiempo real
- Alertas de stock bajo
- Validación de disponibilidad al registrar consultas
- Historial de consumo
- Búsqueda y filtrado

### 📊 Reportes

- **Reporte de Morbilidad**: Estadísticas de diagnósticos más frecuentes
- **Reporte de Consumo**: Análisis de uso de insumos
- Exportación a PDF
- Filtros por fecha
- Gráficos interactivos

## 🔐 Seguridad

- Autenticación basada en tokens (Bearer Token)
- Protección de rutas en frontend y backend
- Validación de datos con Form Requests
- Sanitización de entradas
- CORS configurado

## 🛠️ Tecnologías Utilizadas

### Backend

| Tecnología      | Versión | Propósito         |
| --------------- | ------- | ----------------- |
| Laravel         | 12.x    | Framework PHP     |
| Laravel Sanctum | 4.2     | Autenticación API |
| PHP             | 8.2+    | Lenguaje backend  |
| SQLite/MySQL    | -       | Base de datos     |

### Frontend

| Tecnología   | Versión | Propósito       |
| ------------ | ------- | --------------- |
| Next.js      | 16.0.1  | Framework React |
| React        | 19.2.0  | Librería UI     |
| Tailwind CSS | 3.4.13  | Estilos         |
| SweetAlert2  | 11.26.3 | Alertas         |
| Chart.js     | 4.5.1   | Gráficos        |
| jsPDF        | 3.0.4   | Exportación PDF |

## 📁 Estructura de Archivos

### Backend (infotour-api/)

```
infotour-api/
├── app/
│   ├── Http/
│   │   ├── Controllers/Api/    # Controladores REST
│   │   ├── Requests/            # Validaciones
│   │   └── Middleware/
│   └── Models/                  # Modelos Eloquent
├── database/
│   ├── migrations/              # Esquema de BD
│   └── seeders/                 # Datos iniciales
├── routes/
│   └── api.php                  # Rutas de API
└── tests/                       # Tests automatizados
```

### Frontend (frontend-next/)

```
frontend-next/
├── src/
│   ├── app/                    # App Router
│   │   ├── auth/              # Login
│   │   ├── consultas/         # Chequeos médicos
│   │   ├── historial-medico/  # Historial
│   │   ├── inventario/        # Insumos
│   │   └── reportes/          # Reportes
│   ├── components/            # Componentes reutilizables
│   ├── hooks/                 # Custom hooks
│   └── lib/                   # Utilidades (API, auth)
└── public/                    # Recursos estáticos
```

## 🔧 Scripts Disponibles

### Backend

```bash
# Desarrollo
php artisan serve

# Tests
php artisan test

# Limpiar caché
php artisan cache:clear

# Ver rutas
php artisan route:list
```

### Frontend

```bash
# Desarrollo
npm run dev

# Build producción
npm run build

# Iniciar producción
npm start

# Linting
npm run lint
```

## 📊 API Endpoints

### Autenticación

- `POST /api/login` - Iniciar sesión
- `POST /api/logout` - Cerrar sesión

### Pacientes

- `GET /api/pacientes` - Listar pacientes
- `GET /api/pacientes/{id}` - Ver paciente
- `POST /api/pacientes` - Crear paciente
- `GET /api/pacientes/select` - Lista para combos

### Chequeos

- `GET /api/chequeos` - Listar chequeos
- `GET /api/chequeos/{id}` - Ver chequeo
- `POST /api/chequeos` - Crear chequeo
- `PUT /api/chequeos/{id}` - Actualizar chequeo
- `GET /api/pacientes/{id}/historial` - Historial

### Insumos

- `GET /api/insumos` - Listar insumos
- `GET /api/insumos/all` - Lista completa
- `POST /api/insumos` - Crear insumo
- `PUT /api/insumos/{id}` - Actualizar insumo
- `DELETE /api/insumos/{id}` - Eliminar insumo

### Reportes

- `GET /api/reportes/morbilidad` - Reporte de morbilidad
- `GET /api/reportes/insumos` - Reporte de consumo

## 🧪 Testing

```bash
# Backend
cd infotour-api
php artisan test

# Frontend (cuando se implementen)
cd frontend-next
npm test
```

## 🐛 Troubleshooting

### Backend no conecta con la base de datos

- Verifica que la ruta en `.env` sea absoluta
- Asegúrate de que el archivo `database.sqlite` existe
- Revisa permisos de escritura

### Frontend no conecta con el API

- Verifica que el backend esté corriendo en `http://127.0.0.1:8000`
- Confirma que `NEXT_PUBLIC_API` en `.env.local` sea correcto
- Revisa la consola del navegador para errores CORS

### Error "Class not found"

```bash
cd infotour-api
composer dump-autoload
```

### Estilos no se aplican en el frontend

```bash
cd frontend-next
rm -rf .next
npm run dev
```

## 📱 Responsive Design

La aplicación está optimizada para:

- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)

## 🚀 Despliegue en Producción

### Backend

1. Configurar base de datos MySQL
2. Actualizar `.env` con credenciales de producción
3. Ejecutar migraciones: `php artisan migrate --force`
4. Optimizar: `php artisan optimize`

### Frontend

1. Actualizar `NEXT_PUBLIC_API` con URL de producción
2. Generar build: `npm run build`
3. Iniciar: `npm start`

## 📄 Licencia

MIT License

## 👨‍💻 Contribuir

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para reportar bugs o solicitar features, abre un issue en el repositorio.

---

**Desarrollado con ❤️ para la gestión eficiente de servicios médicos**
