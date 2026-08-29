import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Download, 
  Share2, 
  PlusSquare, 
  X, 
  Smartphone, 
  CheckCircle2, 
  Sparkles, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { BrandLogo } from '../BrandLogo';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  isIOS: boolean;
  onNativeInstall?: () => void;
  hasNativePrompt?: boolean;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  isOpen,
  onClose,
  isIOS,
  onNativeInstall,
  hasNativePrompt
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          className="bg-stone-900 text-stone-100 border border-stone-800 rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl relative overflow-hidden"
        >
          {/* Decorative glow */}
          <div className="absolute -top-16 -right-16 w-36 h-36 bg-emerald-600/20 rounded-full blur-2xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-stone-800/80 hover:bg-stone-700 text-stone-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-900/40 shrink-0">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
                PWA • App Móvil
              </span>
              <h3 className="text-lg font-black text-white leading-tight">
                Instalar App de Repartidor
              </h3>
            </div>
          </div>

          <p className="text-xs text-stone-300 mb-5 leading-relaxed">
            Instala <strong className="text-white">The Healthy Club Repartidores</strong> directamente en tu pantalla de inicio para abrirla como una aplicación nativa, rápida y sin barras de navegador.
          </p>

          {/* Benefits */}
          <div className="space-y-2 mb-5 bg-stone-950/60 p-3.5 rounded-2xl border border-stone-800/80 text-xs">
            <div className="flex items-center gap-2 text-stone-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Acceso directo con 1 toque desde la pantalla principal</span>
            </div>
            <div className="flex items-center gap-2 text-stone-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Funciona fluido y rápido en rutas de CABA & AMBA</span>
            </div>
            <div className="flex items-center gap-2 text-stone-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Modo pantalla completa optimizado para repartidores</span>
            </div>
          </div>

          {/* Installation Instructions */}
          {hasNativePrompt && onNativeInstall ? (
            <button
              onClick={() => {
                onNativeInstall();
                onClose();
              }}
              className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] text-white font-black text-sm shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>INSTALAR AHORA EN MI CELULAR</span>
            </button>
          ) : isIOS ? (
            <div className="space-y-3 bg-stone-800/60 p-4 rounded-2xl border border-stone-700/60">
              <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wide flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Pasos para iPhone / iPad (Safari):
              </h4>
              <div className="space-y-2.5 text-xs text-stone-200">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    Toca el botón <strong>Compartir</strong> <Share2 className="w-3.5 h-3.5 inline mx-1 text-emerald-400" /> en la barra inferior de Safari.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    Desliza hacia abajo y presiona <strong className="text-white">"Agregar a inicio"</strong> (o "Add to Home Screen" <PlusSquare className="w-3.5 h-3.5 inline mx-1 text-emerald-400" />).
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    Toca <strong>"Agregar"</strong> en la esquina superior derecha. ¡Listo!
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 bg-stone-800/60 p-4 rounded-2xl border border-stone-700/60 text-xs text-stone-200">
              <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wide flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                En Android / Navegador Chrome:
              </h4>
              <p>
                Toca el menú de opciones (los 3 puntos <strong>⋮</strong> arriba a la derecha en Chrome) y selecciona <strong className="text-white">"Instalar aplicación"</strong> o <strong className="text-white">"Agregar a la pantalla principal"</strong>.
              </p>
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-stone-800 flex items-center justify-between text-[11px] text-stone-400">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" /> PWA Segura y Verificada
            </span>
            <button
              onClick={onClose}
              className="text-stone-400 hover:text-white font-bold cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
