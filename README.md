# Middleware PF Alimentos — Panel de Administración

Panel de administración SPA construido con **Vue 3 + TypeScript + Ant Design Vue** que consume la API REST de un middleware NestJS para la gestión de datos comerciales (empresas, productos, precios, crédito, despacho, sincronización ETL).

> Proyecto de portafolio — construcción desde cero de un frontend profesional equivalente a uno existente en React + Refine.

---

## Stack

| Capa | Tecnología |
|------|-----------|
| UI | Vue 3.5 + Ant Design Vue 4.2 |
| Lenguaje | TypeScript 5.6 (strict mode) |
| Build | Vite 6 |
| Ruteo | Vue Router 4 |
| Estado | Pinia 2 (stores de auth + color mode) |
| HTTP | Axios (interceptor JWT + manejo 401) |
| Contenedor | Docker multi-stage (node:22-alpine + nginx) |

## Funcionalidades

### Módulos del panel

| Grupo | Recursos |
|-------|----------|
| **Dashboard** | Métricas en tiempo real (sincronizaciones exitosas/fallidas, dominios pendientes, errores recientes) |
| **Catálogo** | Categorías (CRUD), Opciones de Atributos (lectura), Valores de Opciones (CRUD), Productos (CRUD) |
| **Precios** | Tabla de precios por oficina con selector dinámico + sincronización |
| **Despacho** | Órdenes (panel de sincronización) |
| **Comercial** | Fuentes de Stock, Stock por Fuente, Frecuencias, Empresas, Clientes, Rep. de Venta, Crédito, Notas de Crédito, Grupos de Clientes, Prospectos |
| **Reportes** | Sync de Empresas (historial de corridas), Sync de Precios (maestro-detalle con oficinas), Credenciales Clientes |
| **Sistema** | Logs (visor JSON), Programaciones (CRUD con expresión cron), Usuarios |

### Características transversales

- **Autenticación JWT** con interceptor Axios + guard de rutas + redirect en 401
- **Modo oscuro/claro** con persistencia en localStorage y detección de preferencia del sistema
- **Tabla genérica reutilizable** (ResourceTable) con paginación, filtros de texto/select, renderizado personalizado por columna
- **Panel de sincronización** (SyncPanel) con steps, triggers y polling automático (2s × 10 intentos)
- **Formulario genérico** (ResourceForm) con 5 tipos de campo: texto, número, select, switch, contraseña
- **CRUD completo** en categorías, valores de opciones, productos, programaciones y usuarios
- **Tag de estado de migración** (MigrationStatusTag) con mapeo de colores para valores 0-5
- **Sidebar colapsable** con 6 grupos de menú y selección sincronizada con la ruta activa
- **Internacionalización** (español — 116 traducciones)

## Arquitectura

```
src/
├── providers/       → apiClient (Axios + JWT), dataProvider (CRUD), resourcePaths (endpoints)
├── composables/     → useAuth, useTable, useForm, useSync
├── stores/          → auth (Pinia), colorMode (Pinia)
├── components/      → AppLayout, ResourceTable, ResourceForm, SyncPanel, MigrationStatusTag
├── router/          → 25+ rutas lazy-loaded, guards de autenticación
├── pages/           → 30+ páginas (dashboard, login, CRUDs, listados, reportes)
├── types/           → api.ts, auth.ts, resource.ts
└── i18n/            → es.ts (traducciones)
```

Principios:
- **Composables sobre stores globales** — useTable/useForm/useSync son composables que llaman al dataProvider; Pinia solo para auth y color mode
- **Ant Design Vue como framework UI** — mismos componentes, mismos props que Ant Design React
- **Lazy loading** — todas las rutas cargan los componentes bajo demanda

## Cómo correr

### Requisitos

- Node.js 22+
- npm

### Desarrollo local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (puerto 5173)
npm run dev
```

La app carga en `http://localhost:5173`. Apunta por defecto a `https://api.middleware-pfalimentos-node.test`.

Para usar otra URL de API:

```bash
VITE_API_URL=https://tu-api.example.com npm run dev
```

### Producción (Docker)

```bash
# Build
docker build -t middleware-pfalimentos-frontend-vue .

# Run
docker run -p 5173:80 middleware-pfalimentos-frontend-vue
```

### Build estático

```bash
npm run build
# Salida en dist/
```

## Licencia

MIT
