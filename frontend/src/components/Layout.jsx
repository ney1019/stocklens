import { Suspense } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ScanLine,
  Boxes,
  Truck,
  ClipboardList,
  Users,
  LogOut,
  Shield,
  UserCheck,
  Building2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { prefetchPage } from '../routes/pageLoaders';
import { PageSkeleton } from './ui';

// Ítems de navegación (constante a nivel de módulo: no se recrea en cada render)
const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', short: 'Inicio', icon: LayoutDashboard, adminOnly: true },
  { to: '/escaner', label: 'Recepción Pallets', short: 'Recepción', icon: ScanLine, adminOnly: false },
  { to: '/salidas', label: 'Salidas / Despachos', short: 'Salidas', icon: Truck, adminOnly: false },
  { to: '/inventario', label: 'Inventario', short: 'Inventario', icon: Boxes, adminOnly: false },
  { to: '/historial', label: 'Historial', short: 'Historial', icon: ClipboardList, adminOnly: false },
  { to: '/usuarios', label: 'Usuarios', short: 'Usuarios', icon: Users, adminOnly: true },
];

const BrandMark = ({ size = 'md' }) => (
  <div
    className={`${
      size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-9 h-9 rounded-xl'
    } bg-gradient-to-br from-[#2563EB] to-[#1E40AF] flex items-center justify-center text-white shadow-sm shadow-blue-900/20 ring-1 ring-white/10`}
  >
    <ScanLine className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />
  </div>
);

export const Layout = () => {
  const { user, logoutUser, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const visibleNavItems = NAV_ITEMS.filter((item) => !item.adminOnly || isAdmin);
  const prefetchProps = (to) => ({
    onMouseEnter: () => prefetchPage(to),
    onFocus: () => prefetchPage(to),
    onTouchStart: () => prefetchPage(to),
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row">
      {/* =========================================================================
          BARRA LATERAL (ESCRITORIO / TABLET)
          ========================================================================= */}
      <aside className="hidden md:flex md:w-[248px] md:flex-col md:fixed md:inset-y-0 z-40 bg-[#0F172A] text-slate-300">
        {/* Logo */}
        <div className="h-16 flex items-center px-5 gap-3 border-b border-white/[0.06]">
          <BrandMark />
          <div className="min-w-0">
            <h1 className="font-semibold text-[15px] text-white leading-tight tracking-tight flex items-center gap-1.5">
              StockLens
              <span className="text-[9px] uppercase font-semibold tracking-wider bg-[#2563EB]/20 text-blue-300 px-1.5 py-0.5 rounded">
                Almacén
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 flex items-center gap-1 truncate">
              <Building2 className="w-3 h-3 text-slate-500" /> Coca-Cola Perú
            </p>
          </div>
        </div>

        {/* Navegación */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
            Operaciones
          </div>

          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                {...prefetchProps(item.to)}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-[#3B82F6] transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <Icon
                      className={`w-[18px] h-[18px] transition-colors ${
                        isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'
                      }`}
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Perfil y salida */}
        <div className="p-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] ring-1 ring-white/[0.06] mb-2">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                isAdmin ? 'bg-blue-500/15 text-blue-300' : 'bg-emerald-500/15 text-emerald-300'
              }`}
            >
              {isAdmin ? <Shield className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-white truncate">{user?.nombre || 'Usuario'}</p>
              <p className="text-[11px] text-slate-400 truncate">{user?.rol_nombre || 'Almacenero'}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            type="button"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* =========================================================================
          BARRA SUPERIOR (MÓVIL)
          ========================================================================= */}
      <header className="md:hidden sticky top-0 z-40 h-14 px-4 flex items-center justify-between bg-white/85 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2.5">
          <BrandMark size="sm" />
          <span className="font-semibold text-[15px] text-[#0F172A] tracking-tight">StockLens</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#64748B] max-w-[120px] truncate">{user?.nombre}</span>
          <button
            onClick={handleLogout}
            type="button"
            aria-label="Cerrar sesión"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#DC2626] hover:bg-red-50 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* =========================================================================
          CONTENEDOR PRINCIPAL
          ========================================================================= */}
      <main className="flex-1 md:pl-[248px] flex flex-col min-h-screen pb-24 md:pb-8">
        <div key={location.pathname} className="flex-1 px-4 py-5 sm:px-6 md:px-8 md:py-8 max-w-7xl w-full mx-auto animate-slide-up">
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </div>
      </main>

      {/* =========================================================================
          NAVEGACIÓN INFERIOR (MÓVIL)
          ========================================================================= */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-stretch justify-around px-1">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                {...prefetchProps(item.to)}
                className={({ isActive }) =>
                  `relative flex-1 flex flex-col items-center justify-center pt-2.5 pb-2 text-[10px] font-medium ${
                    isActive ? 'text-[#1E40AF]' : 'text-[#64748B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`absolute top-0 h-[3px] w-8 rounded-b-full bg-[#2563EB] transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <Icon className="w-5 h-5" />
                    <span className="mt-1 leading-tight">{item.short}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
