
/** Badge de estado unificado (PENDIENTE, CONFIRMADO, CANCELADO, etc.). */
const ESTILOS_ESTADO = {
  CONFIRMADO: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  PENDIENTE: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  CANCELADO: 'bg-rose-50 text-rose-700 ring-rose-600/20',
};
const PUNTO_ESTADO = {
  CONFIRMADO: 'bg-emerald-500',
  PENDIENTE: 'bg-amber-500',
  CANCELADO: 'bg-rose-500',
};

export const StatusBadge = ({ estado, solid = false, className = '' }) => {
  const key = (estado || '').toUpperCase();
  if (solid) {
    const solidos = {
      CONFIRMADO: 'bg-emerald-600 text-white',
      PENDIENTE: 'bg-amber-500 text-white',
      CANCELADO: 'bg-rose-600 text-white',
    };
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-sm ${
          solidos[key] || 'bg-slate-600 text-white'
        } ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
        {estado}
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ring-1 ring-inset ${
        ESTILOS_ESTADO[key] || 'bg-slate-50 text-slate-600 ring-slate-500/20'
      } ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${PUNTO_ESTADO[key] || 'bg-slate-400'}`} />
      {estado}
    </span>
  );
};

export const Spinner = ({ className = 'w-4 h-4', light = true }) => (
  <span
    className={`inline-block rounded-full border-2 animate-spin ${
      light ? 'border-white/30 border-t-white' : 'border-slate-200 border-t-[#2563EB]'
    } ${className}`}
    aria-hidden="true"
  />
);

export const Skeleton = ({ className = '' }) => <div className={`skeleton ${className}`} />;

/** Esqueleto de tabla para estados de carga. */
export const TableSkeleton = ({ rows = 6, cols = 5 }) => (
  <div className="p-4 sm:p-5 space-y-3" aria-busy="true" aria-label="Cargando">
    <div className="flex gap-4 pb-3 border-b border-[#E2E8F0]">
      {Array.from({ length: cols }).map((_, i) => (
        <Skeleton key={i} className="h-3 flex-1" />
      ))}
    </div>
    {Array.from({ length: rows }).map((_, r) => (
      <div key={r} className="flex gap-4 items-center py-1.5">
        {Array.from({ length: cols }).map((_, c) => (
          <Skeleton key={c} className={`h-4 flex-1 ${c === 0 ? 'max-w-[90px]' : ''}`} />
        ))}
      </div>
    ))}
  </div>
);

/** Esqueleto de tarjetas (grid) para estados de carga. */
export const CardGridSkeleton = ({ items = 6 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-busy="true">
    {Array.from({ length: items }).map((_, i) => (
      <div key={i} className="bg-white rounded-2xl border border-[#E2E8F0] shadow-card overflow-hidden">
        <Skeleton className="h-44 rounded-none" />
        <div className="p-4 space-y-2.5">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/2" />
          <Skeleton className="h-9 w-full mt-3" />
        </div>
      </div>
    ))}
  </div>
);

/** Fallback de Suspense para rutas cargadas en diferido. */
export const PageSkeleton = () => (
  <div className="space-y-6 animate-fade-in" aria-busy="true">
    <div className="space-y-2 pb-5 border-b border-[#E2E8F0]">
      <Skeleton className="h-3 w-48" />
      <Skeleton className="h-7 w-80 max-w-full" />
      <Skeleton className="h-3 w-96 max-w-full" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-card space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-8 w-20" />
        </div>
      ))}
    </div>
    <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-card">
      <TableSkeleton rows={5} />
    </div>
  </div>
);
