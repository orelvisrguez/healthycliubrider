import React, { useState } from 'react';
import { 
  Smartphone, 
  Maximize2, 
  Minimize2, 
  Wifi, 
  Battery, 
  Signal, 
  Leaf, 
  RefreshCw,
  ExternalLink,
  Sparkles,
  Info
} from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({ children }) => {
  const [deviceMode, setDeviceMode] = useState<'mobile-frame' | 'responsive'>('mobile-frame');
  const [currentTime, setCurrentTime] = useState(() => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  });

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col items-center justify-center p-0 md:p-6 select-none font-sans">
      {/* Desktop Helper Bar with Device Toggle */}
      <aside aria-label="Controles del simulador móvil" className="hidden md:flex items-center justify-between w-full max-w-md mb-3 px-3 py-2 rounded-2xl bg-stone-900/90 backdrop-blur-md border border-stone-800 text-stone-300 text-xs shadow-lg">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-bold text-white tracking-tight">The Healthy Club</span>
          <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800/60 font-semibold">
            PWA Drivers
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setDeviceMode(deviceMode === 'mobile-frame' ? 'responsive' : 'mobile-frame')}
            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors flex items-center gap-1 text-[11px] font-semibold cursor-pointer"
            title={deviceMode === 'mobile-frame' ? 'Ver ancho completo' : 'Ver marco móvil'}
          >
            {deviceMode === 'mobile-frame' ? (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Expandir</span>
              </>
            ) : (
              <>
                <Smartphone className="w-3.5 h-3.5" />
                <span>Vista Móvil</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Frame Container */}
      <div
        className={`w-full transition-all duration-300 overflow-hidden ${
          deviceMode === 'mobile-frame'
            ? 'max-w-[430px] md:rounded-[44px] md:shadow-[0_0_60px_rgba(0,0,0,0.8)] md:border-[8px] md:border-stone-800 relative bg-white'
            : 'max-w-md bg-white rounded-3xl shadow-2xl'
        }`}
        style={{
          minHeight: deviceMode === 'mobile-frame' ? '880px' : '100vh',
        }}
      >
        {/* Dynamic Island / Notch + Native Status Bar in Mobile View */}
        <div className="sticky top-0 z-40 bg-stone-900 text-white px-6 pt-3 pb-1 flex items-center justify-between text-xs font-semibold select-none">
          <span>{currentTime}</span>

          {/* Notch / Camera indicator */}
          <div className="w-24 h-4 bg-black rounded-full mx-auto hidden sm:flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-stone-800 ml-auto mr-3" />
          </div>

          <div className="flex items-center gap-1.5 text-stone-300">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <div className="flex items-center">
              <span className="text-[10px] mr-0.5">98%</span>
              <Battery className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
        </div>

        {/* Child Screen */}
        <div className="w-full bg-[#F0F2EF] overflow-x-hidden min-h-[800px]">
          {children}
        </div>
      </div>
    </div>
  );
};
