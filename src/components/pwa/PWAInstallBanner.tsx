import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Smartphone, Download, X, Sparkles } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { PWAInstallModal } from './PWAInstallModal';

interface PWAInstallBannerProps {
  variant?: 'driver' | 'admin';
}

export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({ variant = 'driver' }) => {
  const { 
    canInstall, 
    isInstalled, 
    isIOS, 
    showIOSGuide, 
    setShowIOSGuide, 
    installPWA, 
    hasNativePrompt 
  } = usePWAInstall();

  const [isDismissed, setIsDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('thc_pwa_banner_dismissed') === 'true';
    } catch (e) {
      return false;
    }
  });

  const handleDismiss = () => {
    setIsDismissed(true);
    try {
      sessionStorage.setItem('thc_pwa_banner_dismissed', 'true');
    } catch (e) {}
  };

  const handleInstallClick = async () => {
    await installPWA();
  };

  if (isInstalled || isDismissed) {
    return (
      <PWAInstallModal
        isOpen={showIOSGuide}
        onClose={() => setShowIOSGuide(false)}
        isIOS={isIOS}
        onNativeInstall={handleInstallClick}
        hasNativePrompt={hasNativePrompt}
      />
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-emerald-800 to-green-700 text-white px-3.5 py-2.5 shadow-md flex items-center justify-between text-xs z-30 relative"
      >
        <div className="flex items-center gap-2.5 truncate">
          <div className="w-7 h-7 rounded-lg bg-white/15 backdrop-blur-xs flex items-center justify-center shrink-0">
            <Smartphone className="w-4 h-4 text-emerald-200" />
          </div>
          <div className="truncate">
            <div className="font-bold flex items-center gap-1.5 leading-tight">
              <span>¿Usas esta app en el celular?</span>
              <span className="hidden sm:inline-block px-1.5 py-0.2 rounded text-[9px] bg-emerald-400/20 text-emerald-100 font-extrabold uppercase">
                PWA
              </span>
            </div>
            <p className="text-[11px] text-emerald-100/90 truncate hidden xs:block">
              Instálala en tu pantalla de inicio para acceder en 1 toque.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          <button
            onClick={handleInstallClick}
            className="px-3 py-1.5 rounded-lg bg-white text-emerald-900 hover:bg-emerald-50 active:scale-95 text-[11px] font-black flex items-center gap-1 shadow-xs cursor-pointer transition-transform"
          >
            <Download className="w-3.5 h-3.5 text-emerald-700" />
            <span>Instalar</span>
          </button>
          <button
            onClick={handleDismiss}
            className="p-1 rounded-md text-emerald-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      <PWAInstallModal
        isOpen={showIOSGuide}
        onClose={() => setShowIOSGuide(false)}
        isIOS={isIOS}
        onNativeInstall={handleInstallClick}
        hasNativePrompt={hasNativePrompt}
      />
    </>
  );
};
