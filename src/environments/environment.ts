export const environment = {
  /** Dirección de donde se carga la configuración. Cuando exista el backend, se pone aquí su dirección. */
  landingConfigUrl: 'mock/landing-config.json',
  /** Mensajes que se muestran antes de cargar la configuración, por eso no pueden venir de ella. */
  bootMessages: {
    loading: 'Cargando…',
    error: 'No se pudo cargar el contenido de la página.',
    retry: 'Reintentar',
  },
  // TEMPORAL: eliminar cuando el SetPanel configure el layout
  showVariantSwitcher: true,
};
