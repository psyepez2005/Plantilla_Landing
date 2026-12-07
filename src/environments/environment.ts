export const environment = {
  /** Origen de la configuración. Para integrar el backend, reemplazar por la URL del endpoint. */
  landingConfigUrl: 'mock/landing-config.json',
  /** Mensajes previos a tener la configuración (no pueden venir de ella). */
  bootMessages: {
    loading: 'Cargando…',
    error: 'No se pudo cargar el contenido de la página.',
    retry: 'Reintentar',
  },
  // TEMPORAL: eliminar cuando el SetPanel configure el layout
  showVariantSwitcher: true,
};
