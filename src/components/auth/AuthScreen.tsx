import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Lock, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  AlertCircle,
  Eye,
  EyeOff,
  KeyRound,
  CheckCircle2,
  Smartphone
} from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import { useAuth } from '../../context/AuthContext';
import { PasswordRecoveryModal } from './PasswordRecoveryModal';

export const AuthScreen: React.FC = () => {
  const { login, loginWithGoogle, isLoading, error } = useAuth();

  const [email, setEmail] = useState<string>('orelvis.rguez@gmail.com');
  const [password, setPassword] = useState<string>('healthy2026');
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [isRecoveryOpen, setIsRecoveryOpen] = useState<boolean>(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    const res = await login(email, password, rememberMe);
    if (!res.success && res.message) {
      setLocalError(res.message);
    }
  };

  const handleGoogleSignIn = async () => {
    setLocalError(null);
    setIsGoogleLoading(true);
    try {
      const res = await loginWithGoogle();
      if (!res.success && res.message) {
        setLocalError(res.message);
      }
    } catch (err: any) {
      setLocalError(err.message || 'Error al conectar con Google.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col justify-between relative overflow-hidden text-stone-100 selection:bg-emerald-500 selection:text-white">
      {/* Background visual accents */}
      <div className="absolute -top-36 -right-36 w-96 h-96 rounded-full bg-emerald-600/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-36 w-80 h-80 rounded-full bg-green-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

      {/* Top Brand Header */}
      <header className="px-4 pt-8 pb-3 flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-2"
        >
          <BrandLogo size="lg" variant="white" showSubtitle={true} />
        </motion.div>
        
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Sistema Logístico Central & Repartidores • CABA & AMBA</span>
        </div>
      </header>

      {/* Main Authentication Container */}
      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md bg-white text-stone-900 rounded-3xl shadow-2xl border border-stone-200 p-6 sm:p-8"
        >
          <div className="text-center mb-6">
            <h2 className="text-2xl font-black text-stone-900 tracking-tight">
              Iniciar Sesión
            </h2>
            <p className="text-xs text-stone-500 mt-1 font-medium">
              Accede al panel de control logístico o a tu ruta de entregas
            </p>
          </div>

          {/* Error notification */}
          {(localError || error) && (
            <div className="mb-4 p-3 rounded-2xl bg-rose-50 border border-rose-200 flex items-center gap-2.5 text-rose-700 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{localError || error}</span>
            </div>
          )}

          {/* Google Sign In Button (Prominent) */}
          <button
            id="btn-login-google"
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isGoogleLoading || isLoading}
            className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-stone-50 active:scale-[0.99] border-2 border-stone-200 hover:border-emerald-600 text-stone-800 font-bold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-3 transition-all cursor-pointer disabled:opacity-60"
          >
            {isGoogleLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-emerald-600/30 border-t-emerald-600 rounded-full animate-spin" />
                <span className="text-stone-600">Conectando con Google...</span>
              </div>
            ) : (
              <>
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Continuar con Google</span>
              </>
            )}
          </button>

          {/* Divider */}
          <div className="relative my-5 flex items-center justify-center">
            <div className="border-t border-stone-200 w-full" />
            <span className="bg-white px-3 text-[11px] font-bold uppercase tracking-wider text-stone-400 absolute">
              o ingresa con credenciales
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email input */}
            <div>
              <label className="block text-[11px] font-black text-stone-700 uppercase tracking-wider mb-1.5">
                Correo Electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="input-login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ej. orelvis.rguez@gmail.com"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600 transition-all"
                />
              </div>
            </div>

            {/* Password input */}
            <div>
              <label className="block text-[11px] font-black text-stone-700 uppercase tracking-wider mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="input-login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tu clave de acceso"
                  className="w-full pl-10 pr-10 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-stone-400 hover:text-stone-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember & Recovery links */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none text-stone-600 font-medium">
                <input
                  id="chk-remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4 border-stone-300"
                />
                <span>Recordar sesión</span>
              </label>
              <button
                type="button"
                onClick={() => setIsRecoveryOpen(true)}
                className="text-emerald-700 hover:text-emerald-800 font-bold text-xs hover:underline cursor-pointer flex items-center gap-1"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>¿Olvidaste tu clave?</span>
              </button>
            </div>

            {/* Login Button */}
            <button
              id="btn-login-submit"
              type="submit"
              disabled={isLoading || isGoogleLoading}
              className="w-full mt-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] text-white font-black text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-75"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Validando acceso...</span>
                </div>
              ) : (
                <>
                  <span>INGRESAR AL SISTEMA</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Admin Role Highlight Badge */}
          <div className="mt-5 p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 text-[11px] text-emerald-950 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div className="leading-snug">
              <span className="font-bold text-emerald-900">Acceso de Administrador:</span>
              <p className="text-emerald-800 mt-0.5">
                La cuenta <strong className="font-bold text-stone-900">orelvis.rguez@gmail.com</strong> cuenta con permisos automáticos de <strong>Administrador General</strong> para gestionar flota, rutas y pedidos.
              </p>
            </div>
          </div>

          {/* Footer note */}
          <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400 font-medium">
            <span>The Healthy Club SRL</span>
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> Sesión Cifrada SSL
            </span>
          </div>
        </motion.div>
      </main>

      {/* Password Recovery Modal */}
      <PasswordRecoveryModal
        isOpen={isRecoveryOpen}
        onClose={() => setIsRecoveryOpen(false)}
        initialEmail={email}
        onSuccessLogin={(recoveredEmail) => {
          setEmail(recoveredEmail);
          setPassword('');
        }}
      />
    </div>
  );
};

