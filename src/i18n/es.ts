/**
 * Traducciones al español para el panel de administración.
 * Sigue la misma estructura que el proyecto React existente.
 */
const es = {
  /* Login */
  'login.title': 'Panel Admin — middleware-pfalimentos',
  'login.signin': 'Iniciar sesión',
  'login.fields.email': 'Email',
  'login.fields.password': 'Contraseña',
  'login.errors.requiredEmail': 'El email es requerido',
  'login.errors.validEmail': 'Ingresá un email válido',
  'login.errors.requiredPassword': 'La contraseña es requerida',
  'login.errors.invalidCredentials': 'Credenciales inválidas',
  'login.errors.connectionError': 'Error de conexión',
  'login.sessionExpired': 'Sesión expirada',
  'login.submit': 'Ingresar',
  'login.submitting': 'Ingresando...',

  /* Layout */
  'layout.sider.catalog': 'Catálogo',
  'layout.sider.categories': 'Categorías',
  'layout.sider.attributeOptions': 'Opciones de Atributos',
  'layout.sider.products': 'Productos',
  'layout.sider.prices': 'Precios',
  'layout.sider.pricesTitle': 'Precios',
  'layout.sider.offices': 'Oficinas',
  'layout.sider.dispatch': 'Despacho',
  'layout.sider.orders': 'Órdenes',
  'layout.sider.commercial': 'Comercial',
  'layout.sider.stockSources': 'Fuentes de Stock',
  'layout.sider.stockSourceStocks': 'Stock por Fuente',
  'layout.sider.stockSaleRepresentantSources': 'Fuentes por Rep. Venta',
  'layout.sider.frequencies': 'Frecuencias',
  'layout.sider.companies': 'Empresas',
  'layout.sider.companiesCustomers': 'Clientes',
  'layout.sider.companiesSalesRepresentatives': 'Rep. de Venta',
  'layout.sider.credit': 'Crédito',
  'layout.sider.creditNotes': 'Notas de Crédito',
  'layout.sider.customerGroups': 'Grupos de Clientes',
  'layout.sider.companiesProspects': 'Prospectos',
  'layout.sider.reports': 'Reportes',
  'layout.sider.companiesSyncReport': 'Sync de Empresas',
  'layout.sider.pricesSyncReport': 'Sync de Precios',
  'layout.sider.system': 'Sistema',
  'layout.sider.dashboard': 'Dashboard',
  'layout.sider.logs': 'Logs',
  'layout.sider.schedules': 'Programaciones',
  'layout.sider.users': 'Usuarios',
  'layout.header.greeting': 'Hola, {name}',
  'layout.footer.copyright': 'Middleware Pfalimentos © {year}',

  /* Resource table */
  'table.empty': 'Sin datos',
  'table.loading': 'Cargando...',
  'table.error': 'Error al cargar datos',
  'table.create': 'Nuevo',
  'table.edit': 'Editar',
  'table.delete': 'Eliminar',
  'table.confirmDelete': '¿Estás seguro de eliminar este registro?',
  'table.filter.placeholder': 'Buscar...',
  'table.filter.select': 'Seleccionar',
  'table.pagination.of': 'de',
  'table.pagination.items': 'registros',

  /* Sync panel */
  'sync.trigger': 'Sincronizar',
  'sync.triggering': 'Sincronizando...',
  'sync.synced': 'Sincronizado',
  'sync.lastRun.success': 'Última sincronización: exitosa — {time}',
  'sync.lastRun.failed': 'Última sincronización: fallida',
  'sync.lastRun.none': 'Sin sincronizaciones previas',
  'sync.steps': 'Pasos de sincronización',
  'sync.timeout': 'La sincronización está tomando más de lo esperado',
  'sync.error.connection': 'Error de conexión',
  'sync.error.failed': 'Error de conexión',

  /* Actions */
  'actions.save': 'Guardar',
  'actions.cancel': 'Cancelar',
  'actions.submit': 'Enviar',
  'actions.back': 'Volver al listado',

  /* Notifications */
  'notifications.success': 'Éxito',
  'notifications.error': 'Error (código: {statusCode})',
  'notifications.createSuccess': '{resource} creado correctamente',
  'notifications.createError': 'Hubo un error al crear {resource}',
  'notifications.editSuccess': '{resource} editado correctamente',
  'notifications.editError': 'Hubo un error al editar {resource}',
  'notifications.deleteSuccess': '{resource} eliminado correctamente',
  'notifications.deleteError': 'Hubo un error al eliminar {resource}',

  /* Migration status tags */
  'migracion.migrated': 'Migrado',
  'migracion.new': 'Nuevo',
  'migracion.updated': 'Actualizado',
  'migracion.moved': 'Movido',
  'migracion.destroy': 'Destruir',
  'migracion.destroyed': 'Destruido',

  /* Dashboard */
  'dashboard.title': 'Dashboard',
  'dashboard.successCount': 'Sincronizaciones exitosas (24h)',
  'dashboard.errorCount': 'Errores (24h)',
  'dashboard.runningCount': 'En ejecución',
  'dashboard.totalRuns': 'Total ejecuciones (24h)',
  'dashboard.activeSchedules': 'Programaciones activas',
  'dashboard.pendingByDomain': 'Pendientes por dominio',
  'dashboard.recentErrors': 'Errores recientes',
  'dashboard.noData': 'Sin datos disponibles',
};

export default es;

export type Translations = typeof es;
