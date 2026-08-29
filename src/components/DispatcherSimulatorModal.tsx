import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Radio, 
  Send, 
  Sparkles, 
  X, 
  Bell, 
  AlertTriangle, 
  PlusCircle, 
  CheckCircle2, 
  Play, 
  Pause, 
  Volume2, 
  ShieldCheck,
  Building2,
  Clock
} from 'lucide-react';
import { AppNotification, NotificationType, NotificationPriority } from '../types';
import { NOTIFICATION_PRESETS, NotificationScenarioPreset } from '../data/mockNotifications';
import { requestBrowserNotificationPermission } from '../utils/sound';

interface DispatcherSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendNotification: (notification: AppNotification) => void;
  isAutoSimulating: boolean;
  onToggleAutoSimulate: () => void;
}

export const DispatcherSimulatorModal: React.FC<DispatcherSimulatorModalProps> = ({
  isOpen,
  onClose,
  onSendNotification,
  isAutoSimulating,
  onToggleAutoSimulate,
}) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'custom' | 'auto'>('presets');
  
  // Custom form state
  const [customTitle, setCustomTitle] = useState('URGENTE: Llamar a Base de Operaciones');
  const [customMessage, setCustomMessage] = useState('Por favor comunicate de inmediato con el coordinador de turno por demora en zona Belgrano.');
  const [customType, setCustomType] = useState<NotificationType>('urgent_alert');
  const [customPriority, setCustomPriority] = useState<NotificationPriority>('urgent');
  const [customSender, setCustomSender] = useState('Coordinación de Logística');
  const [permissionState, setPermissionState] = useState<string>(
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported'
  );

  if (!isOpen) return null;

  const handleSendPreset = (preset: NotificationScenarioPreset) => {
    const notif = preset.generateNotification();
    onSendNotification(notif);
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !customMessage.trim()) return;

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} hs`;

    const newNotif: AppNotification = {
      id: `notif-custom-${Date.now()}`,
      title: customTitle.trim(),
      message: customMessage.trim(),
      timestamp: timeStr,
      createdAt: Date.now(),
      type: customType,
      priority: customPriority,
      read: false,
      sender: customSender.trim() || 'Central The Healthy Club',
    };

    onSendNotification(newNotif);
  };

  const handleRequestNativePermission = async () => {
    const res = await requestBrowserNotificationPermission();
    setPermissionState(res);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-3 bg-black/80 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="w-full max-w-lg bg-[#F0F2EF] rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden border border-stone-300 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-emerald-900 px-4 py-3 text-white flex items-center justify-between border-b border-emerald-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                <Radio className="w-4 h-4 text-emerald-300 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-wider text-emerald-300 block">
                  Simulador de Despacho & Eventos
                </span>
                <h3 className="text-sm font-black leading-tight">
                  Base Central 'The Healthy Club'
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Subheader & Navigation Tabs */}
          <div className="p-3 bg-white border-b border-stone-200 space-y-2">
            <p className="text-[11px] text-stone-600 font-medium">
              Simula eventos en tiempo real enviados por la base hacia la app del repartidor (audio WebAudio, vibración, toasts animados y avisos nativos).
            </p>

            <div className="grid grid-cols-3 gap-1.5 pt-0.5">
              <button
                onClick={() => setActiveTab('presets')}
                className={`py-1.5 px-2 rounded-lg text-xs font-black transition-all cursor-pointer border ${
                  activeTab === 'presets'
                    ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                    : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                }`}
              >
                ⚡ Presets Rápidos
              </button>
              <button
                onClick={() => setActiveTab('custom')}
                className={`py-1.5 px-2 rounded-lg text-xs font-black transition-all cursor-pointer border ${
                  activeTab === 'custom'
                    ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                    : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                }`}
              >
                ✍️ Crear Alerta
              </button>
              <button
                onClick={() => setActiveTab('auto')}
                className={`py-1.5 px-2 rounded-lg text-xs font-black transition-all cursor-pointer border ${
                  activeTab === 'auto'
                    ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                    : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                }`}
              >
                ⏱️ Auto-Simulador
              </button>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-3 space-y-2.5 overflow-y-auto no-scrollbar flex-1">
            {/* TAB 1: PRESETS */}
            {activeTab === 'presets' && (
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase text-stone-500 tracking-wider block">
                  Toca cualquier evento para dispararlo a la app:
                </span>

                <div className="space-y-2">
                  {NOTIFICATION_PRESETS.map((preset) => (
                    <div
                      key={preset.id}
                      className="bg-white rounded-xl p-3 border border-stone-200/90 shadow-xs hover:border-emerald-500/70 transition-all flex items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-black text-stone-900">
                            {preset.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block mt-0.5">
                          {preset.category}
                        </span>
                        <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-1">
                          {preset.description}
                        </p>
                      </div>

                      <button
                        onClick={() => handleSendPreset(preset)}
                        className="py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-black flex items-center gap-1 shadow-xs transition-all shrink-0 cursor-pointer"
                      >
                        <Send className="w-3 h-3" />
                        <span>Disparar</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: CUSTOM FORM */}
            {activeTab === 'custom' && (
              <form onSubmit={handleSendCustom} className="bg-white rounded-xl p-3.5 border border-stone-200/90 shadow-xs space-y-3">
                <span className="text-[10px] font-black uppercase text-stone-500 tracking-wider block">
                  Redactar Notificación Personalizada
                </span>

                <div>
                  <label className="block text-[10px] font-black text-stone-700 uppercase tracking-wider mb-1">
                    Título del Mensaje
                  </label>
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="Ej: URGENTE: Desvío en Palermo"
                    className="w-full bg-[#F0F2EF]/70 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs font-bold text-stone-900 focus:bg-white focus:outline-emerald-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-stone-700 uppercase tracking-wider mb-1">
                    Cuerpo del Mensaje
                  </label>
                  <textarea
                    rows={3}
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Escribe las instrucciones detalladas de la base..."
                    className="w-full bg-[#F0F2EF]/70 border border-stone-300 rounded-lg p-2.5 text-xs text-stone-900 focus:bg-white focus:outline-emerald-600"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-black text-stone-700 uppercase tracking-wider mb-1">
                      Tipo de Notificación
                    </label>
                    <select
                      value={customType}
                      onChange={(e) => setCustomType(e.target.value as NotificationType)}
                      className="w-full bg-[#F0F2EF]/70 border border-stone-300 rounded-lg px-2 py-1.5 text-xs font-bold text-stone-900 focus:bg-white focus:outline-emerald-600"
                    >
                      <option value="urgent_alert">🚨 Alerta Urgente</option>
                      <option value="route_assignment">➕ Asignación de Ruta</option>
                      <option value="payment_status">💳 Aviso de Pago</option>
                      <option value="route_update">🚦 Tránsito / Ruta</option>
                      <option value="base_broadcast">🏢 Mensaje General</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-stone-700 uppercase tracking-wider mb-1">
                      Nivel de Prioridad
                    </label>
                    <select
                      value={customPriority}
                      onChange={(e) => setCustomPriority(e.target.value as NotificationPriority)}
                      className="w-full bg-[#F0F2EF]/70 border border-stone-300 rounded-lg px-2 py-1.5 text-xs font-bold text-stone-900 focus:bg-white focus:outline-emerald-600"
                    >
                      <option value="urgent">🔴 Urgente (Alarma Sonora + Vibración)</option>
                      <option value="high">🟡 Alta (Aviso Destacado)</option>
                      <option value="normal">🟢 Normal (Chime Suave)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-stone-700 uppercase tracking-wider mb-1">
                    Remitente
                  </label>
                  <input
                    type="text"
                    value={customSender}
                    onChange={(e) => setCustomSender(e.target.value)}
                    placeholder="Ej: Despacho Central The Healthy Club"
                    className="w-full bg-[#F0F2EF]/70 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-900 focus:bg-white focus:outline-emerald-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-black text-xs shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar Push Inmediata al Repartidor</span>
                </button>
              </form>
            )}

            {/* TAB 3: AUTO-SIMULATION & BROWSER PERMISSIONS */}
            {activeTab === 'auto' && (
              <div className="space-y-3">
                {/* Auto simulator card */}
                <div className="bg-white rounded-xl p-3.5 border border-stone-200/90 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-emerald-600" />
                      <h4 className="text-xs font-black text-stone-900">
                        Simulación Continua de Turno
                      </h4>
                    </div>
                    <span
                      className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                        isAutoSimulating
                          ? 'bg-emerald-100 text-emerald-800 animate-pulse'
                          : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      {isAutoSimulating ? '● ACTIVO (Cada 35s)' : 'PAUSADO'}
                    </span>
                  </div>

                  <p className="text-[11px] text-stone-600 leading-relaxed">
                    Al activar este modo, el sistema enviará automáticamente notificaciones periódicas simuladas desde la base (alertas climáticas, actualizaciones de tránsito y cambios de clientes) mientras interactúas con la app.
                  </p>

                  <button
                    onClick={onToggleAutoSimulate}
                    className={`w-full py-2.5 px-4 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer ${
                      isAutoSimulating
                        ? 'bg-rose-700 hover:bg-rose-600 text-white'
                        : 'bg-stone-900 hover:bg-stone-800 text-white'
                    }`}
                  >
                    {isAutoSimulating ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Detener Auto-Simulación</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Iniciar Auto-Simulación Periódica</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Native Browser Notification Permissions */}
                <div className="bg-white rounded-xl p-3.5 border border-stone-200/90 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-stone-700" />
                      <h4 className="text-xs font-black text-stone-900">
                        Notificaciones Nativas del Dispositivo
                      </h4>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-100 text-stone-700 uppercase">
                      {permissionState}
                    </span>
                  </div>

                  <p className="text-[11px] text-stone-600 leading-relaxed">
                    Habilita las notificaciones Web Push nativas para que la app muestre banners del sistema operativo en tu teléfono o computadora.
                  </p>

                  <button
                    onClick={handleRequestNativePermission}
                    disabled={permissionState === 'granted'}
                    className="w-full py-2 px-3 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-stone-300 disabled:opacity-50 cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>
                      {permissionState === 'granted'
                        ? '✓ Notificaciones Nativas Habilitadas'
                        : 'Solicitar Permiso al Navegador'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 bg-white border-t border-stone-200 flex items-center justify-between">
            <span className="text-[10px] text-stone-500 font-medium">
              The Healthy Club Logistics Engine • v2.4
            </span>

            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-black transition-colors cursor-pointer"
            >
              Listo / Volver a la App
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
