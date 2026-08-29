import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  Mail, 
  ArrowRight, 
  Truck, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  MapPin, 
  Zap,
  Eye,
  EyeOff,
  UserCheck,
  Building2,
  Bike,
  Car,
  AlertCircle,
  KeyRound
} from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import { useAuth } from '../../context/AuthContext';
import { PasswordRecoveryModal } from './PasswordRecoveryModal';
import { ARGENTINA_MOCK_USERS } from '../../data/mockUsers';
import { UserRole } from '../../types';

export const AuthScreen: React.FC = () => {
  const { login, quickLoginAs, isLoading, error } = useAuth();

  const [email, setEmail] = useState<string>('admin@thehealthyclub.com.ar');
  const [password, setPassword] = useState<string>('healthy2026');
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [isRecoveryOpen, setIsRecoveryOpen] = useState<boolean>(false);
  const [roleFilter, setRoleFilter] = useState<'all' | 'admin' | 'driver'>('all');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    const res = await login(email, password, rememberMe);
    if (!res.success && res.message) {
      setLocalError(res.message);
    }
  };

  const handleSelectDemoUser = (user: typeof ARGENTINA_MOCK_USERS[0]) => {
    setEmail(user.email);
    setPassword(user.password || 'healthy2026');
    setLocalError(null);
  };

  const handle1TapLogin = (userId: string) => {
    quickLoginAs(userId);
  };

  const filteredDemoUsers = ARGENTINA_MOCK_USERS.filter((u) => {
    if (roleFilter === 'admin') return u.role === 'admin';
    if (roleFilter === 'driver') return u.role === 'driver';
    return true;
  });

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col justify-between relative overflow-hidden text-stone-100 selection:bg-emerald-500 selection:text-white">
      {/* Background visual accents */}
      <div className="absolute -top-36 -right-36 w-96 h-96 rounded-full bg-emerald-600/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-36 w-80 h-80 rounded-full bg-green-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

      {/* Top Brand Header */}
      <header className="px-4 pt-8 pb-4 flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-2"
        >
          <BrandLogo size="lg" variant="white" showSubtitle={true} />
        </motion.div>
        
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Acceso al Sistema Logístico • CABA & AMBA</span>
        </div>
      </header>

      {/* Main Authentication Container */}
      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full max-w-4xl bg-white text-stone-900 rounded-2xl shadow-2xl border border-stone-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Column: Interactive Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-black text-stone-900 tracking-tight">
                  Iniciar Sesión
                </h2>
                <p className="text-xs text-stone-500 mt-1 font-medium">
                  Ingresa con tus credenciales de operador central o repartidor asignado.
                </p>
              </div>

              {/* Error notification */}
              {(localError || error) && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-2 text-rose-700 text-xs animate-shake">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{localError || error}</span>
                </div>
              )}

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
                      placeholder="nombre@thehealthyclub.com.ar"
                      className="w-full pl-10 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600 transition-all shadow-2xs"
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
                      className="w-full pl-10 pr-10 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600 transition-all shadow-2xs"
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
                  disabled={isLoading}
                  className="w-full mt-3 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] text-white font-black text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-75"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Validando credenciales...</span>
                    </div>
                  ) : (
                    <>
                      <span>INGRESAR AL SISTEMA</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Quick footer guarantee */}
            <div className="pt-6 mt-6 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400 font-medium">
              <span>The Healthy Club SRL • v2.4</span>
              <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" /> Sesión Cifrada SSL
              </span>
            </div>
          </div>

          {/* Right Column: Argentine Mock Accounts Demo Selector */}
          <div className="lg:col-span-5 bg-stone-50 p-6 border-t lg:border-t-0 lg:border-l border-stone-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5 text-stone-900 font-black text-xs">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Cuentas Demo de Prueba</span>
                </div>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  1-Click Login
                </span>
              </div>

              <p className="text-[11px] text-stone-500 mb-3 font-medium">
                Selecciona una cuenta registrada en Argentina para acceder de inmediato según su rol:
              </p>

              {/* Role filter buttons */}
              <div className="grid grid-cols-3 gap-1.5 mb-3.5 p-1 bg-stone-200/60 rounded-xl">
                <button
                  type="button"
                  onClick={() => setRoleFilter('all')}
                  className={`py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                    roleFilter === 'all'
                      ? 'bg-white text-stone-900 shadow-2xs'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Todos (6)
                </button>
                <button
                  type="button"
                  onClick={() => setRoleFilter('admin')}
                  className={`py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                    roleFilter === 'admin'
                      ? 'bg-white text-stone-900 shadow-2xs'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Admin (2)
                </button>
                <button
                  type="button"
                  onClick={() => setRoleFilter('driver')}
                  className={`py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                    roleFilter === 'driver'
                      ? 'bg-white text-stone-900 shadow-2xs'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Repartidor (4)
                </button>
              </div>

              {/* User list */}
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {filteredDemoUsers.map((u) => {
                  const isSelected = email.toLowerCase() === u.email.toLowerCase();
                  return (
                    <div
                      key={u.id}
                      className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50/90 border-emerald-300 ring-1 ring-emerald-400'
                          : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80'
                      }`}
                      onClick={() => handleSelectDemoUser(u)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={u.avatarUrl}
                            alt={u.name}
                            className="w-8 h-8 rounded-full object-cover border border-stone-200"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h4 className="text-xs font-black text-stone-900">{u.name}</h4>
                              <span
                                className={`text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded ${
                                  u.role === 'admin'
                                    ? 'bg-purple-100 text-purple-800 border border-purple-200'
                                    : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                }`}
                              >
                                {u.role === 'admin' ? 'Admin' : 'Repartidor'}
                              </span>
                            </div>
                            <p className="text-[10px] text-stone-500 font-medium truncate max-w-[170px]">
                              {u.roleLabel}
                            </p>
                          </div>
                        </div>

                        {/* 1-Tap Quick Action */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handle1TapLogin(u.id);
                          }}
                          className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black flex items-center gap-1 shadow-2xs transition-transform active:scale-95 cursor-pointer"
                          title={`Ingresar como ${u.name}`}
                        >
                          <Zap className="w-2.5 h-2.5 text-white" />
                          <span>Entrar</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Hint Box */}
            <div className="mt-4 p-3 rounded-xl bg-white border border-stone-200 text-[11px] text-stone-600">
              <div className="flex items-start gap-2">
                <Building2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Rol Admin:</strong> Acceso a gestión de rutas, flota y monitoreo GPS central.<br />
                  <strong>Rol Repartidor:</strong> Vista móvil PWA de entregas, cobros y viandas asignadas.
                </p>
              </div>
            </div>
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
