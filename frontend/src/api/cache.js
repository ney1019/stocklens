/**
 * Caché en memoria con stale-while-revalidate y deduplicación de peticiones en vuelo.
 *
 * - Los datos viven en memoria durante toda la sesión (se borran al recargar la pestaña
 *   o al cerrar sesión).
 * - `ttl` solo decide si un dato sigue "fresco": un dato vencido se sigue mostrando al
 *   instante (getCached) mientras fetchWithCache trae la versión nueva.
 * - Si ya hay un request activo para la misma clave, se reutiliza la misma promesa.
 */

export const DEFAULT_TTL = 60_000;

const store = new Map(); // key -> { data, ts }
const inFlight = new Map(); // key -> Promise
const fetchers = new Map(); // key -> último fetcher usado (para revalidar tras invalidar)

/** Devuelve el dato en caché (fresco o vencido) o `undefined` si no existe. */
export const getCached = (key) => store.get(key)?.data;

export const setCached = (key, data) => {
  store.set(key, { data, ts: Date.now() });
};

export const isFresh = (key, ttl = DEFAULT_TTL) => {
  const entry = store.get(key);
  return !!entry && Date.now() - entry.ts < ttl;
};

/**
 * Devuelve el dato fresco de caché o lo pide al servidor.
 * @param {string} key
 * @param {() => Promise<any>} fetcher
 * @param {{ ttl?: number, force?: boolean }} [opciones]
 */
export const fetchWithCache = (key, fetcher, { ttl = DEFAULT_TTL, force = false } = {}) => {
  fetchers.set(key, fetcher);

  if (!force && isFresh(key, ttl)) {
    return Promise.resolve(store.get(key).data);
  }

  const activa = inFlight.get(key);
  if (activa) return activa;

  const promesa = fetcher()
    .then((data) => {
      // Solo se guarda si nadie invalidó la clave mientras la petición estaba en vuelo
      if (inFlight.get(key) === promesa) setCached(key, data);
      return data;
    })
    .finally(() => {
      if (inFlight.get(key) === promesa) inFlight.delete(key);
    });

  inFlight.set(key, promesa);
  return promesa;
};

/**
 * Invalida todas las claves que empiezan por el/los prefijos indicados.
 * Por defecto vuelve a pedirlas en segundo plano, para que al entrar a la pestaña
 * los datos reales ya estén (o estén llegando) sin mostrar información vieja.
 * @param {string | string[]} prefijos  ('' = todo)
 * @param {{ revalidate?: boolean }} [opciones]
 */
export const invalidateCache = (prefijos, { revalidate = true } = {}) => {
  const lista = Array.isArray(prefijos) ? prefijos : [prefijos];
  const coincide = (key) => lista.some((p) => key.startsWith(p));

  const claves = new Set([...store.keys(), ...inFlight.keys(), ...fetchers.keys()].filter(coincide));

  claves.forEach((key) => {
    store.delete(key);
    inFlight.delete(key);
  });

  if (revalidate) {
    claves.forEach((key) => {
      const fetcher = fetchers.get(key);
      if (fetcher) fetchWithCache(key, fetcher).catch(() => {});
    });
  } else {
    claves.forEach((key) => fetchers.delete(key));
  }
};

/** Vacía toda la caché (p. ej. al cerrar sesión). */
export const clearCache = () => invalidateCache('', { revalidate: false });
