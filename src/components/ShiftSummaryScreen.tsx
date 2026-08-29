import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Banknote, 
  CheckCircle2, 
  AlertTriangle, 
  Package, 
  Share2, 
  MessageCircle, 
  Download, 
  LogOut, 
  RotateCcw, 
  Building2, 
  ShieldCheck, 
  Calendar, 
  User, 
  Check, 
  Clock, 
  Copy,
  Receipt
} from 'lucide-react';
import { DeliveryStop, DriverProfile, RouteStats } from '../types';
import { formatARS, getCurrentArgentineDate } from '../utils/formatters';
import { BrandLogo } from './BrandLogo';
import confetti from 'canvas-confetti';

interface ShiftSummaryScreenProps {
  driver: DriverProfile;
  stops: DeliveryStop[];
  stats: RouteStats;
  onBackToRoute: () => void;
  onFinishShift: () => void;
  onResetData: () => void;
}

export const ShiftSummaryScreen: React.FC<ShiftSummaryScreenProps> = ({
  driver,
  stops,
  stats,
  onBackToRoute,
  onFinishShift,
  onResetData,
}) => {
  const [copiedReport, setCopiedReport] = useState(false);
  const currentDate = getCurrentArgentineDate();

  const cashOrders = stops.filter((s) => s.paymentMethod === 'cash');
  const deliveredCashOrders = cashOrders.filter((s) => s.status === 'delivered');
  const failedOrders = stops.filter((s) => s.status === 'failed');
  const deliveredOrders = stops.filter((s) => s.status === 'delivered');

  const generateWhatsAppReport = () => {
    let report = `*📋 RENDICIÓN DE RUTA - THE HEALTHY CLUB*\n`;
    report += `👤 *Repartidor:* ${driver.name}\n`;
    report += `📅 *Fecha:* ${currentDate}\n`;
    report += `🛵 *Zona:* ${driver.zone}\n`;
    report += `⏱️ *Turno:* ${driver.shift}\n\n`;

    report += `*💵 EFECTIVO A RENDIR EN BASE: ${formatARS(stats.totalCashCollected)} ARS*\n\n`;

    report += `*📊 RESUMEN DE VIAJE:*\n`;
    report += `• Total Paradas: ${stats.totalStops}\n`;
    report += `• Entregas Exitosas: ${stats.deliveredStops}\n`;
    report += `• Entregas Fallidas: ${stats.failedStops}\n`;
    report += `• Viandas Entregadas: ${stats.deliveredMeals} de ${stats.totalMeals}\n\n`;

    if (deliveredCashOrders.length > 0) {
      report += `*💰 DETALLE COBROS EN EFECTIVO:*\n`;
      deliveredCashOrders.forEach((o) => {
        report += `✓ Parada #${o.orderNumber}: ${o.clientName} (${o.address}) ➔ ${formatARS(o.amountToCollect)}\n`;
      });
      report += `\n`;
    }

    if (failedOrders.length > 0) {
      report += `*⚠️ INCIDENCIAS / NO ENTREGADOS:*\n`;
      failedOrders.forEach((o) => {
        report += `✗ Parada #${o.orderNumber}: ${o.clientName} (${o.address}) - Motivo: ${o.failedReason || 'No atiende'}\n`;
      });
      report += `\n`;
    }

    report += `_Rendición generada desde App Repartidores PWA_`;
    return report;
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(generateWhatsAppReport());
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleCopyReport = () => {
    navigator.clipboard.writeText(generateWhatsAppReport());
    setCopiedReport(true);
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.8 },
    });
    setTimeout(() => setCopiedReport(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F0F2EF] flex flex-col pb-28">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-stone-900 text-white px-3 py-2.5 flex items-center justify-between shadow-md border-b border-stone-800">
        <button
          onClick={onBackToRoute}
          className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-white transition-colors flex items-center gap-1 font-bold text-xs cursor-pointer border border-stone-700"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver a la Ruta</span>
        </button>

        <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-emerald-600 text-white">
          Cierre de Turno
        </span>
      </header>

      {/* Main Summary Content */}
      <main className="p-3 space-y-3 max-w-lg mx-auto w-full">
        {/* Title and date */}
        <div className="bg-white rounded-xl p-3.5 border border-stone-200/90 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">
              Liquidación y Hoja de Rendición
            </span>
            <span className="text-[11px] font-semibold text-stone-500">
              {currentDate}
            </span>
          </div>
          <h1 className="text-lg font-black text-stone-900 leading-snug">
            Resumen de Turno
          </h1>
          <p className="text-[11px] text-stone-500 font-medium">
            Repartidor: <strong className="text-stone-800">{driver.name}</strong> • {driver.vehicle} ({driver.licensePlate})
          </p>
        </div>

        {/* VAULT: EFECTIVO TOTAL A RENDIR EN BASE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-amber-500 rounded-xl p-4 text-stone-950 shadow-md border border-amber-600 relative overflow-hidden"
        >
          <div className="relative z-10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-stone-950 text-amber-300">
                💰 TESORERÍA / CAJA
              </span>
              <Building2 className="w-4 h-4 text-stone-950" />
            </div>

            <div>
              <span className="text-[10px] font-extrabold text-stone-900 uppercase tracking-wider block">
                TOTAL EFECTIVO A RENDIR EN BASE:
              </span>
              <div className="text-3xl font-black tracking-tight text-stone-950 mt-0.5">
                {formatARS(stats.totalCashCollected)} ARS
              </div>
            </div>

            <div className="pt-1.5 border-t border-stone-950/20 flex items-center justify-between text-[11px] text-stone-900 font-semibold">
              <span>Cobrado en {deliveredCashOrders.length} pedido(s)</span>
              <span>Total esperado: {formatARS(stats.totalCashToCollect)}</span>
            </div>
          </div>
        </motion.div>

        {/* Deliveries Overview KPI Grid */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white rounded-xl p-2.5 border border-stone-200/90 text-center shadow-xs">
            <span className="text-[10px] font-bold text-stone-500 uppercase block">
              Entregadas
            </span>
            <span className="text-xl font-black text-emerald-600 mt-0.5 block">
              {stats.deliveredStops}
            </span>
            <span className="text-[9px] text-stone-400 font-semibold">
              de {stats.totalStops} paradas
            </span>
          </div>

          <div className="bg-white rounded-xl p-2.5 border border-stone-200/90 text-center shadow-xs">
            <span className="text-[10px] font-bold text-stone-500 uppercase block">
              Fallidas
            </span>
            <span className="text-xl font-black text-rose-600 mt-0.5 block">
              {stats.failedStops}
            </span>
            <span className="text-[9px] text-stone-400 font-semibold">
              Incidencias
            </span>
          </div>

          <div className="bg-white rounded-xl p-2.5 border border-stone-200/90 text-center shadow-xs">
            <span className="text-[10px] font-bold text-stone-500 uppercase block">
              Viandas
            </span>
            <span className="text-xl font-black text-stone-900 mt-0.5 block">
              {stats.deliveredMeals}
            </span>
            <span className="text-[9px] text-stone-400 font-semibold">
              de {stats.totalMeals} entr.
            </span>
          </div>
        </div>

        {/* WhatsApp & Copy Report Action Card */}
        <div className="bg-white rounded-xl p-3.5 border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-100" />
              <h3 className="text-xs font-black text-stone-900">
                Notificar a Base de Logística
              </h3>
            </div>
            <span className="text-[9px] font-bold uppercase bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
              Automático
            </span>
          </div>
          <p className="text-[11px] text-stone-500 font-medium">
            Envía el detalle exacto de tus cobranzas e incidencias al WhatsApp de coordinación.
          </p>

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <button
              onClick={handleShareWhatsApp}
              className="py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] transition-all cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Enviar WhatsApp</span>
            </button>

            <button
              onClick={handleCopyReport}
              className="py-2.5 px-3 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs flex items-center justify-center gap-1.5 border border-stone-200 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedReport ? '¡Copiado!' : 'Copiar Texto'}</span>
            </button>
          </div>
        </div>

        {/* Detailed Breakdown of Deliveries */}
        <div className="bg-white rounded-xl p-3.5 border border-stone-200/90 shadow-xs space-y-2.5">
          <h3 className="text-xs font-black text-stone-900 uppercase tracking-wider">
            Detalle Pedido por Pedido
          </h3>

          <div className="space-y-1.5">
            {stops.map((stop) => {
              const isDelivered = stop.status === 'delivered';
              const isFailed = stop.status === 'failed';
              const isCash = stop.paymentMethod === 'cash';

              return (
                <div
                  key={stop.id}
                  className={`p-2.5 rounded-lg border flex items-center justify-between text-xs ${
                    isDelivered
                      ? 'bg-emerald-50/30 border-emerald-200'
                      : isFailed
                      ? 'bg-rose-50/30 border-rose-200'
                      : 'bg-stone-50 border-stone-200'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-md font-black text-[10px] flex items-center justify-center shrink-0 ${
                        isDelivered
                          ? 'bg-emerald-600 text-white'
                          : isFailed
                          ? 'bg-red-600 text-white'
                          : 'bg-stone-300 text-stone-800'
                      }`}
                    >
                      {stop.orderNumber}
                    </span>
                    <div className="truncate">
                      <h4 className="font-extrabold text-stone-900 truncate text-[11px]">
                        {stop.clientName}
                      </h4>
                      <p className="text-[10px] text-stone-500 truncate">
                        {stop.address} • {stop.mealsCount} viandas
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0 ml-2">
                    {isCash ? (
                      <span className="font-black text-stone-950 bg-amber-400 px-1.5 py-0.5 rounded text-[10px] block">
                        {formatARS(stop.amountToCollect)}
                      </span>
                    ) : (
                      <span className="font-bold text-emerald-700 text-[10px] block">
                        ✓ Mercado Pago
                      </span>
                    )}

                    <span className="text-[9px] font-semibold text-stone-400 capitalize block mt-0.5">
                      {stop.status === 'delivered' ? 'Entregado' : stop.status === 'failed' ? 'Fallido' : 'Pendiente'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 inset-x-0 p-3 bg-white/95 backdrop-blur-md border-t border-stone-200 z-30 max-w-lg mx-auto shadow-lg space-y-1.5">
        <button
          onClick={onFinishShift}
          className="w-full py-3 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 active:scale-[0.98] text-white font-black text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>CERRAR TURNO Y SALIR</span>
        </button>

        <button
          onClick={onResetData}
          className="w-full py-1.5 px-3 rounded-lg bg-transparent hover:bg-stone-100 text-stone-600 font-bold text-[11px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reiniciar simulación de prueba</span>
        </button>
      </div>
    </div>
  );
};
