import {
  getDashboardStats,
  getEscaneos,
  getProductos,
  getCategorias,
  getSalidas,
  getUsuarios,
} from './api';
import { fetchWithCache } from './cache';
import { QK } from './keys';

export { QK };

/** Lecturas cacheadas. Cada una acepta { ttl, force }. */
export const queries = {
  dashboardStats: (o) => fetchWithCache(QK.dashboardStats, getDashboardStats, o),
  escaneos: (o) => fetchWithCache(QK.escaneos, () => getEscaneos(), o),
  escaneosRecientes: (o) => fetchWithCache(QK.escaneosRecientes, () => getEscaneos({ limit: 5 }), o),
  productos: (o) => fetchWithCache(QK.productos, getProductos, o),
  categorias: (o) => fetchWithCache(QK.categorias, getCategorias, o),
  salidas: (o) => fetchWithCache(QK.salidas, getSalidas, o),
  usuarios: (o) => fetchWithCache(QK.usuarios, getUsuarios, o),
};

/** Datos que necesita cada ruta (usado para precargar desde el menú). */
const datosPorRuta = {
  '/dashboard': () => [queries.dashboardStats(), queries.escaneosRecientes()],
  '/inventario': () => [queries.productos(), queries.categorias()],
  '/historial': () => [queries.escaneos()],
  '/salidas': () => [queries.salidas(), queries.productos()],
  '/escaner': () => [queries.productos()],
  '/usuarios': () => [queries.usuarios()],
};

/** Precarga en segundo plano los datos de una ruta (no hace nada si ya están frescos). */
export const prefetchRouteData = (path) => {
  const fn = datosPorRuta[path];
  if (fn) Promise.allSettled(fn());
};
