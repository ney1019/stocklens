import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ScanLine,
  Building2,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  Zap,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { login } from '../api/api';
import { useAuth } from '../context/AuthContext';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { loginUser, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirección si ya cuenta con sesión activa
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.rol_nombre === 'Administrador' || user.rol_id === 1) {
        navigate('/dashboard', { replace: true });
      } else {
        navigate('/escaner', { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const emailLimpio = email.trim();
    if (!emailLimpio || !password) {
      setError('Por favor ingrese su correo electrónico y contraseña.');
      return;
    }

    try {
      setLoading(true);
      const data = await login({ email: emailLimpio, password });
      loginUser(data);

      // Redirección estricta según el rol validado por el backend
      if (data.rol_nombre === 'Administrador' || data.rol_id === 1) {
        navigate('/dashboard', { replace: true });
      } else {
        navigate('/escaner', { replace: true });
      }
    } catch (err) {
      setError(
        err.message ||
          'No se pudo conectar con el servidor. Verifique su conexión o intente más tarde.'
      );
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    'w-full h-12 bg-white border rounded-xl text-sm text-[#0F172A] placeholder-slate-400 shadow-sm shadow-slate-900/[0.02] focus:outline-none focus:ring-4 focus:ring-[#2563EB]/15 focus:border-[#2563EB]';
  const inputBorder = error ? 'border-red-300' : 'border-[#E2E8F0] hover:border-slate-300';

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-white">
      {/* =========================================================================
          PANEL IZQUIERDO: PROPUESTA DE VALOR
          ========================================================================= */}
      <section className="relative overflow-hidden bg-[#0F172A] text-white px-6 py-8 sm:px-10 lg:px-14 lg:py-12 flex flex-col justify-between gap-10">
        {/* Degradado sutil + patrón geométrico ligero */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(1200px 600px at -10% -20%, rgba(37,99,235,0.35), transparent 60%), radial-gradient(800px 500px at 110% 120%, rgba(30,64,175,0.45), transparent 60%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse at 30% 40%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 30% 40%, black 30%, transparent 75%)',
          }}
        />

        {/* Marca */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#1E40AF] flex items-center justify-center shadow-lg shadow-blue-900/40 ring-1 ring-white/15">
            <ScanLine className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xl font-bold tracking-tight leading-tight">StockLens</p>
            <p className="text-xs text-slate-400 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" />
              Distribuidora Embotelladora Coca-Cola Perú
            </p>
          </div>
        </div>

        {/* Mensaje central + tarjetas de valor (ocultas en móvil para ir directo al formulario) */}
        <div className="relative z-10 max-w-lg hidden sm:block">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] ring-1 ring-white/10 text-[11px] font-medium text-blue-200 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Gestión inteligente de almacén
          </div>
          <h1 className="text-3xl lg:text-[40px] font-bold tracking-tight leading-[1.1] mb-4">
            Tu inventario al día,{' '}
            <span className="bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">
              en segundos y sin errores.
            </span>
          </h1>
          <p className="text-slate-300/90 text-[15px] leading-relaxed mb-8">
            Registra el ingreso de paquetes y pallets con una sola foto, verifica las cantidades
            fácilmente y mantén el stock siempre sincronizado.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: Zap, titulo: 'Escaneo rápido', texto: 'Foto al lote y conteo automático de paquetes.', color: 'text-blue-300 bg-blue-500/15' },
              { icon: CheckCircle2, titulo: 'Control seguro', texto: 'Revisa y confirma antes de mover el stock.', color: 'text-emerald-300 bg-emerald-500/15' },
              { icon: ShieldCheck, titulo: 'Trazabilidad', texto: 'Historial completo de ingresos y despachos.', color: 'text-sky-300 bg-sky-500/15' },
            ].map(({ icon: Icon, titulo, texto, color }) => (
              <div
                key={titulo}
                className="p-4 rounded-xl bg-white/[0.04] ring-1 ring-white/[0.08] backdrop-blur-sm hover:bg-white/[0.07] transition-colors"
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-sm font-semibold mb-1">{titulo}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{texto}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 hidden lg:flex items-center justify-between text-xs text-slate-500">
          <span>© {new Date().getFullYear()} StockLens · Operaciones y Logística</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Acceso corporativo seguro
          </span>
        </div>
      </section>

      {/* =========================================================================
          PANEL DERECHO: FORMULARIO
          ========================================================================= */}
      <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-16 bg-[#F8FAFC] lg:bg-white">
        <div className="w-full max-w-[400px] animate-slide-up">
          <div className="mb-8">
            <h2 className="text-[28px] font-bold text-[#0F172A] tracking-tight">Iniciar sesión</h2>
            <p className="text-sm text-[#64748B] mt-1.5">
              Ingrese el correo y la contraseña asignados por la administración.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200/80 text-sm text-red-700 flex items-start gap-2.5 animate-scale-in"
            >
              <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
              <div className="flex-1 leading-snug">{error}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="block text-[13px] font-medium text-[#0F172A] mb-1.5">
                Correo electrónico
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@stocklens.com"
                  className={`${inputBase} ${inputBorder} pl-10 pr-3.5`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-[13px] font-medium text-[#0F172A] mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`${inputBase} ${inputBorder} pl-10 pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-[#0F172A] hover:bg-slate-100 cursor-pointer"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group w-full h-12 bg-[#1E40AF] hover:bg-[#1D4ED8] text-white font-semibold rounded-xl text-sm shadow-lg shadow-blue-900/20 hover:shadow-blue-900/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-wait"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verificando credenciales…</span>
                </>
              ) : (
                <>
                  <span>Ingresar al sistema</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 pt-6 border-t border-[#E2E8F0] text-xs text-[#64748B] text-center leading-relaxed">
            ¿Problemas para acceder? Contacte con el supervisor o administrador del sistema en planta.
          </p>
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
