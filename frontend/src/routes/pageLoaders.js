import { lazy } from 'react';
import { prefetchRouteData } from '../api/queries';

/**
 * Importadores de cada página. Se usan tanto para React.lazy (code splitting por ruta)
 * como para precargar el chunk cuando el usuario pasa el cursor por el menú.
 */
export const pageLoaders = {
  '/login': () => import('../pages/LoginPage'),
  '/dashboard': () => import('../pages/DashboardPage'),
  '/escaner': () => import('../pages/ScannerPage'),
  '/salidas': () => import('../pages/SalidasPage'),
  '/inventario': () => import('../pages/InventoryPage'),
  '/historial': () => import('../pages/HistoryPage'),
  '/usuarios': () => import('../pages/UsersPage'),
};

const precargados = new Set();

/**
 * Precarga el chunk JS de la ruta (una sola vez) y sus datos de API
 * (fetchWithCache no hace nada si ya están frescos o en vuelo).
 */
export const prefetchPage = (path) => {
  prefetchRouteData(path);

  const loader = pageLoaders[path];
  if (!loader || precargados.has(path)) return;
  precargados.add(path);
  loader().catch(() => precargados.delete(path));
};

export const LoginPage = lazy(pageLoaders['/login']);
export const DashboardPage = lazy(pageLoaders['/dashboard']);
export const ScannerPage = lazy(pageLoaders['/escaner']);
export const SalidasPage = lazy(pageLoaders['/salidas']);
export const InventoryPage = lazy(pageLoaders['/inventario']);
export const HistoryPage = lazy(pageLoaders['/historial']);
export const UsersPage = lazy(pageLoaders['/usuarios']);
