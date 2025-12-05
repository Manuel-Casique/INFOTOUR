# 🏥 INFOTOUR - API Backend

Sistema de Gestión de Servicio Médico - API REST con Laravel 12

## 📋 Descripción

API REST para la gestión integral de un servicio médico, incluyendo:

-   👥 Gestión de pacientes y personas
-   🩺 Registro de chequeos médicos (normales y ocupacionales)
-   💊 Control de inventario de insumos médicos
-   📊 Generación de reportes de morbilidad y consumo

## 🛠️ Tecnologías

-   **Laravel**: 12.x
-   **PHP**: 8.2+
-   **Base de Datos**: SQLite (desarrollo) / MySQL/PostgreSQL (producción)
-   **Autenticación**: Laravel Sanctum (Token-based)
-   **Validación**: Form Requests personalizados

## 📦 Requisitos del Sistema

-   PHP >= 8.2
-   Composer
-   SQLite3 (desarrollo) o MySQL/PostgreSQL (producción)
-   Extensiones PHP: PDO, Mbstring, OpenSSL, Tokenizer, XML, Ctype, JSON

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd infotour-api
```

### 2. Instalar dependencias

```bash
composer install
```

### 3. Configurar variables de entorno

```bash
# Copiar archivo de ejemplo
copy .env.example .env

# Generar clave de aplicación
php artisan key:generate
```

### 4. Configurar base de datos

Edita el archivo `.env` con tus credenciales:

```env
# Para SQLite (desarrollo)
DB_CONNECTION=sqlite
DB_DATABASE=C:\ruta\absoluta\database\database.sqlite

# Para MySQL (producción)
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=infotour
DB_USERNAME=root
DB_PASSWORD=
```

### 5. Ejecutar migraciones y seeders

```bash
# Crear base de datos SQLite (si no existe)
type nul > database\database.sqlite

# Ejecutar migraciones
php artisan migrate

# Poblar con datos iniciales
php artisan db:seed
```

### 6. Iniciar servidor de desarrollo

```bash
php artisan serve
```

La API estará disponible en: `http://127.0.0.1:8000`

## 🔐 Autenticación

### Login

```http
POST /api/login
Content-Type: application/json

{
  "username": "admin",
  "password": "password"
}
```

**Respuesta exitosa:**

```json
{
    "token": "1|abc123...",
    "usuario": {
        "id": 1,
        "username": "admin",
        "name": "Administrador",
        "status": 1
    }
}
```

### Usar el token

Incluye el token en el header `Authorization` de todas las peticiones protegidas:

```http
GET /api/pacientes
Authorization: Bearer 1|abc123...
```

### Logout

```http
POST /api/logout
Authorization: Bearer 1|abc123...
```

## 📚 Endpoints Principales

### Rutas Públicas

-   `GET /api/ping` - Health check

### Rutas Protegidas (requieren autenticación)

#### Pacientes

-   `GET /api/pacientes` - Listar pacientes (paginado)
-   `GET /api/pacientes/{id}` - Ver paciente
-   `GET /api/pacientes/select` - Lista para combos
-   `POST /api/pacientes` - Crear paciente

#### Chequeos

-   `GET /api/chequeos` - Listar chequeos
-   `GET /api/chequeos/{id}` - Ver chequeo
-   `POST /api/chequeos` - Crear chequeo
-   `PUT /api/chequeos/{id}` - Actualizar chequeo
-   `GET /api/pacientes/{id}/historial` - Historial del paciente

#### Insumos

-   `GET /api/insumos` - Listar insumos (paginado, búsqueda)
-   `GET /api/insumos/all` - Lista completa para combos
-   `GET /api/insumos/{id}` - Ver insumo
-   `POST /api/insumos` - Crear insumo
-   `PUT /api/insumos/{id}` - Actualizar insumo
-   `DELETE /api/insumos/{id}` - Eliminar insumo

#### Reportes

-   `GET /api/reportes/morbilidad` - Reporte de morbilidad
-   `GET /api/reportes/insumos` - Reporte de consumo de insumos

#### Catálogos

-   `GET /api/tipos-documento` - Tipos de documento
-   `GET /api/departamentos` - Departamentos

## 🧪 Testing

```bash
# Ejecutar todos los tests
php artisan test

# Ejecutar tests específicos
php artisan test --filter=PacienteTest
```

## 📝 Estructura del Proyecto

```
infotour-api/
├── app/
│   ├── Http/
│   │   ├── Controllers/Api/    # Controladores de API
│   │   ├── Requests/            # Form Requests (validación)
│   │   └── Middleware/
│   ├── Models/                  # Modelos Eloquent
│   └── Providers/
├── database/
│   ├── migrations/              # Migraciones de BD
│   └── seeders/                 # Datos iniciales
├── routes/
│   └── api.php                  # Rutas de API
└── tests/                       # Tests automatizados
```

## 🔧 Comandos Útiles

```bash
# Limpiar caché
php artisan cache:clear
php artisan config:clear
php artisan route:clear

# Ver rutas
php artisan route:list

# Crear nueva migración
php artisan make:migration create_table_name

# Crear nuevo modelo
php artisan make:model ModelName -m

# Crear nuevo controlador
php artisan make:controller Api/ControllerName

# Crear Form Request
php artisan make:request StoreRequestName
```

## 👥 Usuarios de Prueba

Después de ejecutar los seeders:

```
Username: admin
Password: password
```

## 🐛 Troubleshooting

### Error: "SQLSTATE[HY000] [14] unable to open database file"

-   Verifica que la ruta en `DB_DATABASE` sea absoluta
-   Asegúrate de que el archivo existe y tiene permisos de escritura

### Error: "Class 'X' not found"

```bash
composer dump-autoload
```

### Error de permisos en storage/

```bash
# Windows (PowerShell como administrador)
icacls storage /grant Users:F /T
icacls bootstrap\cache /grant Users:F /T
```

## 📄 Licencia

MIT License

## 👨‍💻 Desarrollo

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para reportar bugs o solicitar features, abre un issue en el repositorio.
