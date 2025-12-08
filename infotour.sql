-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost:3306
-- Tiempo de generación: 24-11-2025 a las 00:47:41
-- Versión del servidor: 8.4.3
-- Versión de PHP: 8.3.16

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `infotour`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `campos`
--

CREATE TABLE `campos` (
  `id` bigint UNSIGNED NOT NULL,
  `paciente_id` bigint UNSIGNED NOT NULL,
  `campo_tipo_id` bigint UNSIGNED NOT NULL,
  `dato` text COLLATE utf8mb4_unicode_ci,
  `status` tinyint NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `campos_tipos`
--

CREATE TABLE `campos_tipos` (
  `id` bigint UNSIGNED NOT NULL,
  `tipo_paciente_id` bigint UNSIGNED NOT NULL,
  `nombre_campo` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tipo_campo` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` tinyint NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `chequeos`
--

CREATE TABLE `chequeos` (
  `id` bigint UNSIGNED NOT NULL,
  `paciente_id` bigint UNSIGNED NOT NULL,
  `profesional_id` bigint UNSIGNED NOT NULL,
  `fecha_hora` timestamp NOT NULL,
  `tipo_chequeo_id` bigint UNSIGNED NOT NULL,
  `status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'activo',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `chequeos`
--

INSERT INTO `chequeos` (`id`, `paciente_id`, `profesional_id`, `fecha_hora`, `tipo_chequeo_id`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 1, '2025-11-17 04:00:00', 1, '1', '2025-11-17 07:19:42', '2025-11-17 07:19:42'),
(2, 2, 1, '2025-11-17 04:00:00', 2, '1', '2025-11-17 16:53:22', '2025-11-17 16:53:22'),
(3, 4, 1, '2025-11-17 04:00:00', 2, '1', '2025-11-17 17:11:24', '2025-11-17 17:11:24'),
(4, 3, 1, '2025-11-17 04:00:00', 1, '1', '2025-11-17 19:58:51', '2025-11-17 19:58:51'),
(5, 1, 1, '2025-11-17 04:00:00', 1, '1', '2025-11-17 20:03:05', '2025-11-17 20:03:05'),
(6, 4, 1, '2025-11-17 04:00:00', 1, '1', '2025-11-18 00:57:05', '2025-11-18 00:57:05'),
(7, 5, 1, '2025-11-18 04:00:00', 1, '1', '2025-11-19 00:35:46', '2025-11-19 00:35:46'),
(8, 7, 1, '2025-11-19 04:00:00', 1, '1', '2025-11-19 23:38:16', '2025-11-19 23:38:16'),
(9, 8, 1, '2025-11-20 04:00:00', 1, '1', '2025-11-20 19:04:23', '2025-11-20 19:04:23'),
(11, 1, 1, '2025-11-23 04:00:00', 1, '1', '2025-11-24 02:40:09', '2025-11-24 02:40:09'),
(12, 9, 1, '2025-11-24 04:00:00', 1, '1', '2025-11-24 04:01:11', '2025-11-24 04:01:11'),
(13, 12, 1, '2025-11-24 04:00:00', 1, '1', '2025-11-24 04:32:55', '2025-11-24 04:32:55');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `chequeos_comunes_detalles`
--

CREATE TABLE `chequeos_comunes_detalles` (
  `chequeo_id` bigint UNSIGNED NOT NULL,
  `causa` text COLLATE utf8mb4_unicode_ci,
  `descripcion` text COLLATE utf8mb4_unicode_ci,
  `observacion` text COLLATE utf8mb4_unicode_ci,
  `tratamiento` text COLLATE utf8mb4_unicode_ci,
  `status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'activo',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `chequeos_comunes_detalles`
--

INSERT INTO `chequeos_comunes_detalles` (`chequeo_id`, `causa`, `descripcion`, `observacion`, `tratamiento`, `status`, `created_at`, `updated_at`) VALUES
(1, 'dolor de cabeza', 'lo que sea', NULL, 'supergod', '1', NULL, '2025-11-17 19:57:51'),
(4, 'dolor de cabeza', 'migraña', NULL, 'lo que sea', '1', '2025-11-17 19:58:51', '2025-11-17 19:58:51'),
(5, 'sasdas', 'asdasd', NULL, 'asdasd', '1', '2025-11-17 20:03:05', '2025-11-17 20:03:05'),
(6, 'prueba nueva', 'ola', NULL, 'mamalo roberto', '1', '2025-11-18 00:57:05', '2025-11-18 01:00:43'),
(7, 'dolor', 'no esta bien', NULL, 'estará bien', '1', '2025-11-19 00:35:46', '2025-11-19 00:35:46'),
(8, 'Se rompio la pierna', 'Pierna rota', NULL, 'Acetaminofen', '1', '2025-11-19 23:38:16', '2025-11-20 18:56:31'),
(9, 'dolor de cabeza', 'migraña', NULL, 'se indico acetaminofen', '1', '2025-11-20 19:04:23', '2025-11-20 19:04:23'),
(11, 'pierna rota', 'se rompio la pierna', NULL, NULL, 'activo', '2025-11-24 02:40:09', '2025-11-24 02:40:09'),
(12, 'dolor de cabeza', 'migraña', NULL, NULL, 'activo', '2025-11-24 04:01:11', '2025-11-24 04:01:11'),
(13, 'Dolor de Mano Izquierda', 'No tiene mano izquierda', NULL, NULL, 'activo', '2025-11-24 04:32:55', '2025-11-24 04:32:55');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `chequeos_especiales_detalles`
--

CREATE TABLE `chequeos_especiales_detalles` (
  `chequeo_id` bigint UNSIGNED NOT NULL,
  `antiguedad` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `peso` decimal(16,2) DEFAULT NULL,
  `talla` decimal(10,2) DEFAULT NULL,
  `imc` decimal(6,2) DEFAULT NULL,
  `pulso` int DEFAULT NULL,
  `t_arterial` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `fr` int DEFAULT NULL,
  `spo2_prbpm` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `observaciones` text COLLATE utf8mb4_unicode_ci,
  `otras_observacion` text COLLATE utf8mb4_unicode_ci,
  `conclusion` text COLLATE utf8mb4_unicode_ci,
  `recomendaciones` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `chequeos_especiales_detalles`
--

INSERT INTO `chequeos_especiales_detalles` (`chequeo_id`, `antiguedad`, `peso`, `talla`, `imc`, `pulso`, `t_arterial`, `fr`, `spo2_prbpm`, `observaciones`, `otras_observacion`, `conclusion`, `recomendaciones`, `created_at`, `updated_at`) VALUES
(2, '1 año', 65.00, 33.00, 0.06, 20, '120/80', 32, '323', 'ahora si sirve', 'adsads', 'god', 'asdads', NULL, '2025-11-17 19:00:12'),
(3, '2 años', 65.00, 20.00, 0.16, 20, '100/60', 100, '98%/100', 'bastante estres', NULL, 'apta para vacaciones', 'necesita descansar bien y dormir bastante', '2025-11-17 17:11:24', '2025-11-17 17:11:24');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `chequeo_insumos`
--

CREATE TABLE `chequeo_insumos` (
  `id` bigint UNSIGNED NOT NULL,
  `chequeo_id` bigint UNSIGNED NOT NULL,
  `insumo_id` bigint UNSIGNED NOT NULL,
  `cantidad_usada` int NOT NULL DEFAULT '0',
  `status` tinyint NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `chequeo_insumos`
--

INSERT INTO `chequeo_insumos` (`id`, `chequeo_id`, `insumo_id`, `cantidad_usada`, `status`, `created_at`, `updated_at`) VALUES
(1, 7, 4, 2, 1, NULL, NULL),
(2, 7, 5, 1, 1, NULL, NULL),
(3, 8, 1, 1, 1, NULL, NULL),
(4, 8, 2, 3, 1, NULL, NULL),
(5, 8, 4, 1, 1, NULL, NULL),
(7, 9, 4, 1, 1, NULL, NULL),
(8, 11, 4, 1, 1, NULL, NULL),
(9, 12, 4, 1, 1, '2025-11-24 04:01:11', '2025-11-24 04:01:11'),
(10, 13, 5, 2, 1, '2025-11-24 04:32:55', '2025-11-24 04:32:55'),
(11, 13, 2, 2, 1, '2025-11-24 04:32:55', '2025-11-24 04:32:55');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `departamento`
--

CREATE TABLE `departamento` (
  `id` bigint UNSIGNED NOT NULL,
  `gerencia_id` bigint UNSIGNED NOT NULL,
  `nombre_departamento` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fecha_creacion` date DEFAULT NULL,
  `status` tinyint NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `departamento`
--

INSERT INTO `departamento` (`id`, `gerencia_id`, `nombre_departamento`, `fecha_creacion`, `status`) VALUES
(1, 1, 'Recepción', '2025-11-16', 1),
(2, 1, 'Recursos Humanos', '2025-11-16', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `departamentos`
--

CREATE TABLE `departamentos` (
  `id` bigint UNSIGNED NOT NULL,
  `nombre` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nombre_departamento` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `departamentos`
--

INSERT INTO `departamentos` (`id`, `nombre`, `nombre_departamento`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Sistemas', 'Sistemas', 1, '2025-11-24 04:40:22', '2025-11-24 04:40:22'),
(2, 'Recursos Humanos', 'Recursos Humanos', 1, '2025-11-24 04:40:22', '2025-11-24 04:40:22'),
(3, 'Contabilidad', 'Contabilidad', 1, '2025-11-24 04:40:22', '2025-11-24 04:40:22'),
(4, 'Administración', 'Administración', 1, '2025-11-24 04:40:22', '2025-11-24 04:40:22'),
(5, 'Operaciones', 'Operaciones', 1, '2025-11-24 04:40:22', '2025-11-24 04:40:22'),
(6, 'Mantenimiento', 'Mantenimiento', 1, '2025-11-24 04:40:22', '2025-11-24 04:40:22'),
(7, 'Recepción', 'Recepción', 1, '2025-11-24 04:40:22', '2025-11-24 04:40:22'),
(8, 'Cocina', 'Cocina', 1, '2025-11-24 04:40:22', '2025-11-24 04:40:22'),
(9, 'Limpieza', 'Limpieza', 1, '2025-11-24 04:40:22', '2025-11-24 04:40:22'),
(10, 'Seguridad', 'Seguridad', 1, '2025-11-24 04:40:22', '2025-11-24 04:40:22');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `gerencia`
--

CREATE TABLE `gerencia` (
  `id` bigint UNSIGNED NOT NULL,
  `nombre_gerencia` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fecha_creacion` date DEFAULT NULL,
  `status` tinyint NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `gerencia`
--

INSERT INTO `gerencia` (`id`, `nombre_gerencia`, `fecha_creacion`, `status`) VALUES
(1, 'Gerencia General', '2025-11-16', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `insumos`
--

CREATE TABLE `insumos` (
  `id` bigint UNSIGNED NOT NULL,
  `nombre` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `descripcion` text COLLATE utf8mb4_unicode_ci,
  `cantidad_actual` int NOT NULL DEFAULT '0',
  `status` tinyint NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `insumos`
--

INSERT INTO `insumos` (`id`, `nombre`, `descripcion`, `cantidad_actual`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Alcohol', 'Alcohol etílico 70%', 20, 1, NULL, '2025-11-18 23:45:13'),
(2, 'Guantes', 'Guantes descartables', 98, 1, NULL, '2025-11-24 04:32:55'),
(3, 'Mascarillas', 'Mascarillas quirúrgicas', 150, 1, NULL, NULL),
(4, 'Acetaminofén', 'tabletas de 50mg', 9, 1, '2025-11-18 22:53:52', '2025-11-24 04:01:11'),
(5, 'Ibuprofeno', 'blister de 25mg', 18, 1, '2025-11-18 22:54:35', '2025-11-24 04:32:55'),
(6, 'Agua Oxigenada', 'Botellas de 1Lt', 5, 1, '2025-11-19 23:39:39', '2025-11-20 18:30:48'),
(7, 'batron', 'medicina', 2, 1, '2025-11-20 19:06:42', '2025-11-20 19:06:42');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2025_11_16_203742_create_catalogo_tables', 1),
(5, '2025_11_16_203843_create_personas_pacientes_campos_tables', 1),
(6, '2025_11_16_203944_create_chequeos_tables', 1),
(7, '2025_11_16_210143_create_roles_table', 1),
(8, '2025_11_16_210214_add_role_and_username_to_users_table', 1),
(9, '2025_11_16_223613_create_personal_access_tokens_table', 2),
(10, '2025_11_17_005025_add_timestamps_to_personas_and_others', 3),
(11, '2024_01_01_000001_add_timestamps_to_chequeo_insumos', 4),
(12, '2025_11_24_003905_create_departamentos_table', 5);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pacientes`
--

CREATE TABLE `pacientes` (
  `id` bigint UNSIGNED NOT NULL,
  `persona_id` bigint UNSIGNED NOT NULL,
  `tipo_paciente_id` bigint UNSIGNED NOT NULL,
  `departamento_id` bigint UNSIGNED DEFAULT NULL,
  `status` tinyint NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `pacientes`
--

INSERT INTO `pacientes` (`id`, `persona_id`, `tipo_paciente_id`, `departamento_id`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 3, NULL, 1, '2025-11-17 04:51:32', '2025-11-17 04:51:32'),
(2, 2, 3, NULL, 1, '2025-11-17 04:52:39', '2025-11-17 04:52:39'),
(3, 3, 2, NULL, 1, '2025-11-17 05:04:19', '2025-11-17 05:04:19'),
(4, 4, 2, NULL, 1, '2025-11-17 17:09:17', '2025-11-17 17:09:17'),
(5, 5, 1, NULL, 1, '2025-11-18 20:37:36', '2025-11-18 20:37:36'),
(7, 7, 4, NULL, 1, '2025-11-19 23:37:00', '2025-11-19 23:37:00'),
(8, 8, 2, NULL, 1, '2025-11-20 19:03:34', '2025-11-20 19:03:34'),
(9, 9, 2, NULL, 1, '2025-11-24 01:59:18', '2025-11-24 01:59:18'),
(12, 12, 2, NULL, 1, '2025-11-24 04:31:44', '2025-11-24 04:31:44');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint UNSIGNED NOT NULL,
  `name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(7, 'App\\Models\\User', 1, 'infotour', '369eac1cb1a445b2a1a57acd0b35466278b24d5d58a4b8528828312efffca9a0', '[\"*\"]', NULL, NULL, '2025-11-17 20:50:40', '2025-11-17 20:50:40'),
(17, 'App\\Models\\User', 1, 'infotour', 'f5a19a8bc71771c43d8b9f067d67ce83a7f41af4bb16aba0fa04cf918c0acda7', '[\"*\"]', '2025-11-24 04:47:09', NULL, '2025-11-24 02:55:16', '2025-11-24 04:47:09');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `personas`
--

CREATE TABLE `personas` (
  `id` bigint UNSIGNED NOT NULL,
  `tipo_documento_id` bigint UNSIGNED NOT NULL,
  `first_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `document` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `gender` char(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `birthdate` date DEFAULT NULL,
  `nivel_universitario` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `estado_civil` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `profesion` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `direccion` text COLLATE utf8mb4_unicode_ci,
  `status` tinyint NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `personas`
--

INSERT INTO `personas` (`id`, `tipo_documento_id`, `first_name`, `last_name`, `document`, `gender`, `birthdate`, `nivel_universitario`, `estado_civil`, `profesion`, `direccion`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 'Manuel', 'Casique', '29864784', 'M', '2002-03-18', 'Bachiller', 'soltero', 'estudiante', 'porlamar', 1, '2025-11-17 04:51:32', '2025-11-17 04:51:32'),
(2, 1, 'vanessa', 'casique', '30548043', 'F', '2004-09-24', NULL, 'soltero', 'estudiante', 'porlamar', 1, '2025-11-17 04:52:39', '2025-11-17 04:52:39'),
(3, 1, 'Gilmarys', 'Mata', '30230133', 'F', '2004-03-04', 'bachiller', 'soltero', 'estudiante', 'porlamar', 1, '2025-11-17 05:04:19', '2025-11-17 05:04:19'),
(4, 1, 'Thamara', 'de Casique', '11465244', 'F', '1975-12-25', 'Licenciada', 'casada', 'admnistradora', 'porlamar', 1, '2025-11-17 17:09:17', '2025-11-17 17:09:17'),
(5, 1, 'Omar', 'Ibarra', '25904959', 'M', '1997-12-13', 'Ingeniero', 'soltero', 'Analista', 'sdgsg', 1, '2025-11-18 20:37:36', '2025-11-18 20:37:36'),
(7, 1, 'Christian Daniel', 'Martinez Villa', '30707525', 'M', '2004-07-14', 'Bachiller', 'Soltero', 'Estudiante', 'taka taka', 1, '2025-11-19 23:37:00', '2025-11-19 23:37:00'),
(8, 1, 'Darbelis', 'Salazar', '19318126', 'F', '2010-06-20', 'Ingeniero', 'casada', 'Ingeniero', 'porlamar', 1, '2025-11-20 19:03:34', '2025-11-20 19:03:34'),
(9, 2, 'Javier', 'Regnault', '30926759', 'M', '2005-01-18', 'Técnico', 'Soltero', 'estudiante', 'carupano', 1, '2025-11-24 01:59:18', '2025-11-24 03:36:08'),
(10, 2, 'sadasdasd', 'asdasdasd', '123123123', 'M', '0123-03-12', 'Universitario', 'Casado/a', 'asdasd', '13asdasd', 1, '2025-11-24 02:40:38', '2025-11-24 02:40:38'),
(11, 2, 'sadasdasd', 'asdasdasd', '1231231232', 'M', '0123-03-12', 'Universitario', 'Casado/a', 'asdasda', '13asdasd', 1, '2025-11-24 02:41:38', '2025-11-24 02:41:38'),
(12, 1, 'César Augusto', 'Vethencourt Coello', '30414518', 'M', '2004-07-02', 'Bachiller', 'Soltero/a', 'Estudiante', 'Santa Ana', 1, '2025-11-24 04:31:44', '2025-11-24 04:31:44');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `roles`
--

CREATE TABLE `roles` (
  `id` bigint UNSIGNED NOT NULL,
  `rol` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `roles`
--

INSERT INTO `roles` (`id`, `rol`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Admin', 1, '2025-11-17 01:05:58', '2025-11-17 01:05:58'),
(2, 'Usuario', 1, '2025-11-17 01:05:58', '2025-11-17 01:05:58');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tipos_chequeos`
--

CREATE TABLE `tipos_chequeos` (
  `id` bigint UNSIGNED NOT NULL,
  `tipo_chequeo` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `es_especial` tinyint NOT NULL DEFAULT '0',
  `status` tinyint NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `tipos_chequeos`
--

INSERT INTO `tipos_chequeos` (`id`, `tipo_chequeo`, `es_especial`, `status`) VALUES
(1, 'Consulta general', 0, 1),
(2, 'Examen ocupacional', 1, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tipos_pacientes`
--

CREATE TABLE `tipos_pacientes` (
  `id` bigint UNSIGNED NOT NULL,
  `tipo` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` tinyint NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `tipos_pacientes`
--

INSERT INTO `tipos_pacientes` (`id`, `tipo`, `status`) VALUES
(1, 'Empleado', 1),
(2, 'Huesped', 1),
(3, 'Pasante', 1),
(4, 'Externo', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tipo_documento`
--

CREATE TABLE `tipo_documento` (
  `id` bigint UNSIGNED NOT NULL,
  `tipo` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` tinyint NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `tipo_documento`
--

INSERT INTO `tipo_documento` (`id`, `tipo`, `status`) VALUES
(1, 'Venezolano', 1),
(2, 'Extranjero', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `users`
--

CREATE TABLE `users` (
  `id` bigint UNSIGNED NOT NULL,
  `username` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role_id` bigint UNSIGNED DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '1',
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `users`
--

INSERT INTO `users` (`id`, `username`, `role_id`, `status`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'admin', 1, 1, 'Administrador INFOTOUR', 'admin@infotour.local', NULL, '$2y$12$K3cVJa.k4fFoceyuvwy/euiUOxnOZ28TdlrMIqmp7A8gCSW.2LrTK', NULL, '2025-11-17 01:06:01', '2025-11-17 01:06:01');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indices de la tabla `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indices de la tabla `campos`
--
ALTER TABLE `campos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `campos_paciente_id_foreign` (`paciente_id`),
  ADD KEY `campos_campo_tipo_id_foreign` (`campo_tipo_id`);

--
-- Indices de la tabla `campos_tipos`
--
ALTER TABLE `campos_tipos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `campos_tipos_tipo_paciente_id_foreign` (`tipo_paciente_id`);

--
-- Indices de la tabla `chequeos`
--
ALTER TABLE `chequeos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `chequeos_paciente_id_foreign` (`paciente_id`),
  ADD KEY `chequeos_profesional_id_foreign` (`profesional_id`),
  ADD KEY `chequeos_tipo_chequeo_id_foreign` (`tipo_chequeo_id`);

--
-- Indices de la tabla `chequeos_comunes_detalles`
--
ALTER TABLE `chequeos_comunes_detalles`
  ADD PRIMARY KEY (`chequeo_id`);

--
-- Indices de la tabla `chequeos_especiales_detalles`
--
ALTER TABLE `chequeos_especiales_detalles`
  ADD PRIMARY KEY (`chequeo_id`);

--
-- Indices de la tabla `chequeo_insumos`
--
ALTER TABLE `chequeo_insumos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `chequeo_insumos_chequeo_id_foreign` (`chequeo_id`),
  ADD KEY `chequeo_insumos_insumo_id_foreign` (`insumo_id`);

--
-- Indices de la tabla `departamento`
--
ALTER TABLE `departamento`
  ADD PRIMARY KEY (`id`),
  ADD KEY `departamento_gerencia_id_foreign` (`gerencia_id`);

--
-- Indices de la tabla `departamentos`
--
ALTER TABLE `departamentos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indices de la tabla `gerencia`
--
ALTER TABLE `gerencia`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `insumos`
--
ALTER TABLE `insumos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indices de la tabla `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `pacientes`
--
ALTER TABLE `pacientes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pacientes_persona_id_foreign` (`persona_id`),
  ADD KEY `pacientes_tipo_paciente_id_foreign` (`tipo_paciente_id`),
  ADD KEY `pacientes_departamento_id_foreign` (`departamento_id`);

--
-- Indices de la tabla `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indices de la tabla `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indices de la tabla `personas`
--
ALTER TABLE `personas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personas_document_unique` (`document`),
  ADD KEY `personas_tipo_documento_id_foreign` (`tipo_documento_id`);

--
-- Indices de la tabla `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indices de la tabla `tipos_chequeos`
--
ALTER TABLE `tipos_chequeos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `tipos_pacientes`
--
ALTER TABLE `tipos_pacientes`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `tipo_documento`
--
ALTER TABLE `tipo_documento`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD UNIQUE KEY `users_username_unique` (`username`),
  ADD KEY `users_role_id_foreign` (`role_id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `campos`
--
ALTER TABLE `campos`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `campos_tipos`
--
ALTER TABLE `campos_tipos`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `chequeos`
--
ALTER TABLE `chequeos`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT de la tabla `chequeo_insumos`
--
ALTER TABLE `chequeo_insumos`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `departamento`
--
ALTER TABLE `departamento`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `departamentos`
--
ALTER TABLE `departamentos`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `gerencia`
--
ALTER TABLE `gerencia`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `insumos`
--
ALTER TABLE `insumos`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `pacientes`
--
ALTER TABLE `pacientes`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT de la tabla `personas`
--
ALTER TABLE `personas`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `roles`
--
ALTER TABLE `roles`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `tipos_chequeos`
--
ALTER TABLE `tipos_chequeos`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `tipos_pacientes`
--
ALTER TABLE `tipos_pacientes`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `tipo_documento`
--
ALTER TABLE `tipo_documento`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `campos`
--
ALTER TABLE `campos`
  ADD CONSTRAINT `campos_campo_tipo_id_foreign` FOREIGN KEY (`campo_tipo_id`) REFERENCES `campos_tipos` (`id`),
  ADD CONSTRAINT `campos_paciente_id_foreign` FOREIGN KEY (`paciente_id`) REFERENCES `pacientes` (`id`);

--
-- Filtros para la tabla `campos_tipos`
--
ALTER TABLE `campos_tipos`
  ADD CONSTRAINT `campos_tipos_tipo_paciente_id_foreign` FOREIGN KEY (`tipo_paciente_id`) REFERENCES `tipos_pacientes` (`id`);

--
-- Filtros para la tabla `chequeos`
--
ALTER TABLE `chequeos`
  ADD CONSTRAINT `chequeos_paciente_id_foreign` FOREIGN KEY (`paciente_id`) REFERENCES `pacientes` (`id`),
  ADD CONSTRAINT `chequeos_profesional_id_foreign` FOREIGN KEY (`profesional_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `chequeos_tipo_chequeo_id_foreign` FOREIGN KEY (`tipo_chequeo_id`) REFERENCES `tipos_chequeos` (`id`);

--
-- Filtros para la tabla `chequeos_comunes_detalles`
--
ALTER TABLE `chequeos_comunes_detalles`
  ADD CONSTRAINT `chequeos_comunes_detalles_chequeo_id_foreign` FOREIGN KEY (`chequeo_id`) REFERENCES `chequeos` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `chequeos_especiales_detalles`
--
ALTER TABLE `chequeos_especiales_detalles`
  ADD CONSTRAINT `chequeos_especiales_detalles_chequeo_id_foreign` FOREIGN KEY (`chequeo_id`) REFERENCES `chequeos` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `chequeo_insumos`
--
ALTER TABLE `chequeo_insumos`
  ADD CONSTRAINT `chequeo_insumos_chequeo_id_foreign` FOREIGN KEY (`chequeo_id`) REFERENCES `chequeos` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `chequeo_insumos_insumo_id_foreign` FOREIGN KEY (`insumo_id`) REFERENCES `insumos` (`id`);

--
-- Filtros para la tabla `departamento`
--
ALTER TABLE `departamento`
  ADD CONSTRAINT `departamento_gerencia_id_foreign` FOREIGN KEY (`gerencia_id`) REFERENCES `gerencia` (`id`);

--
-- Filtros para la tabla `pacientes`
--
ALTER TABLE `pacientes`
  ADD CONSTRAINT `pacientes_departamento_id_foreign` FOREIGN KEY (`departamento_id`) REFERENCES `departamento` (`id`),
  ADD CONSTRAINT `pacientes_persona_id_foreign` FOREIGN KEY (`persona_id`) REFERENCES `personas` (`id`),
  ADD CONSTRAINT `pacientes_tipo_paciente_id_foreign` FOREIGN KEY (`tipo_paciente_id`) REFERENCES `tipos_pacientes` (`id`);

--
-- Filtros para la tabla `personas`
--
ALTER TABLE `personas`
  ADD CONSTRAINT `personas_tipo_documento_id_foreign` FOREIGN KEY (`tipo_documento_id`) REFERENCES `tipo_documento` (`id`);

--
-- Filtros para la tabla `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
