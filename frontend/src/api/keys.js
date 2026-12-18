/** Claves de caché. Los prefijos permiten invalidar grupos (p. ej. 'dashboard'). */
export const QK = {
  dashboardStats: 'dashboard:stats',
  escaneos: 'escaneos',
  // Empieza por 'escaneos' para que invalidateCache(QK.escaneos) también la invalide
  escaneosRecientes: 'escaneos:recientes',
  productos: 'productos',
  categorias: 'categorias',
  salidas: 'salidas',
  usuarios: 'usuarios',
};
