import React, { useState } from 'react';
import { motion } from 'motion/react';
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
  Leaf
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CURRENT_DRIVER } from '../data/mockData';

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('marcos.benitez@thehealthyclub.com.ar');
  const [password, setPassword] = useState('••••••••');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 450);
  };

  const handleQuickDemo = () => {
    setEmail(CURRENT_DRIVER.email);
    setPassword('repartidor2026');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 300);
  };

  return (
    <div className="min-h-screen bg-stone-900 flex flex-col justify-between relative overflow-hidden text-stone-100">
      {/* Background visual accents */}
      <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-emerald-600/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-32 w-72 h-72 rounded-full bg-green-500/10 blur-3xl pointer-events-none" />

      {/* Top Brand Header */}
      <div className="px-4 pt-6 pb-3 flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-2"
        >
          <BrandLogo size="md" variant="white" showSubtitle={true} />
        </motion.div>
        
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold mt-1">
          <Truck className="w-3 h-3" />
          <span>App Exclusiva para Repartidores • PWA</span>
        </div>
      </div>

      {/* Main Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex-1 bg-white text-stone-900 rounded-t-2xl sm:rounded-2xl mx-0 sm:mx-3 p-4 sm:p-5 flex flex-col justify-between shadow-xl relative z-10 border border-stone-200"
      >
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-black text-stone-900 tracking-tight">
              Bienvenido, Repartidor
            </h2>
            <p className="text-[11px] text-stone-500 mt-0.5 font-medium">
              Inicia sesión con tus credenciales de logística para ver tu hoja de ruta del día.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Email Field */}
            <div>
              <label className="block text-[10px] font-black text-stone-700 uppercase tracking-wider mb-1">
                Correo Electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="repartidor@thehealthyclub.com.ar"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#F0F2EF]/70 border border-stone-200 rounded-xl text-xs font-semibold text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600 transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-[10px] font-black text-stone-700 uppercase tracking-wider mb-1">
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tu contraseña asignada"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#F0F2EF]/70 border border-stone-200 rounded-xl text-xs font-semibold text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600 transition-all"
                />
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-[11px] pt-0.5">
              <label className="flex items-center gap-1.5 cursor-pointer select-none text-stone-600 font-medium">
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                />
                Recordar mi sesión
              </label>
              <span className="text-emerald-700 font-semibold cursor-pointer hover:underline">
                ¿Problemas con PIN?
              </span>
            </div>

            {/* Big Action Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-black text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-75"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Cargando Ruta...</span>
                </div>
              ) : (
                <>
                  <span>INGRESAR A MI RUTA</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access Bar */}
          <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-emerald-800 font-bold text-[11px]">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Acceso Rápido de Prueba (Demo)</span>
              </div>
              <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-200 text-emerald-900">
                1-Tap
              </span>
            </div>
            <p className="text-[11px] text-stone-600">
              Ingresar como <strong>Marcos Benítez</strong> (Turno Mañana • CABA Norte: Palermo, Belgrano, Colegiales).
            </p>
            <button
              type="button"
              onClick={handleQuickDemo}
              className="w-full mt-0.5 py-2 px-3 rounded-lg bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Zap className="w-3 h-3 text-emerald-600" />
              <span>Entrar como Marcos Benítez (6 Pedidos)</span>
            </button>
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-3 border-t border-stone-100 text-center space-y-0.5">
          <p className="text-[10px] text-stone-400 font-medium">
            The Healthy Club Argentina S.R.L. • Versión 2.4.0
          </p>
          <div className="flex items-center justify-center gap-3 text-[10px] text-stone-500 font-semibold">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-2.5 h-2.5 text-emerald-600" /> Encriptación SSL
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5 text-emerald-600" /> GPS Activo
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
