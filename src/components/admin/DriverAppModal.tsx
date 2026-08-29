import React, { useState } from 'react';
import { X, Smartphone, ExternalLink, RefreshCw, CheckCircle2 } from 'lucide-react';
import { MobileFrame } from '../MobileFrame';
import { DashboardScreen } from '../DashboardScreen';
import { DeliveryDetailScreen } from '../DeliveryDetailScreen';
import { ShiftSummaryScreen } from '../ShiftSummaryScreen';
import { DeliveryStop, DriverProfile, RouteStats, FailureReason } from '../../types';
import { CURRENT_DRIVER } from '../../data/mockData';

interface DriverAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  stops: DeliveryStop[];
  onDeliverStop: (stopId: string, receivedBy: string, cashCollected: boolean, notes?: string) => void;
  onFailStop: (stopId: string, reason: FailureReason, note?: string) => void;
}

export const DriverAppModal: React.FC<DriverAppModalProps> = ({
  isOpen,
  onClose,
  stops,
  onDeliverStop,
  onFailStop,
}) => {
  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'detail' | 'summary'>('dashboard');
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);

  if (!isOpen) return null;

  const activeStop = stops.find((s) => s.id === selectedStopId) || null;

  // Calculate stats for the driver app
  const stats: RouteStats = {
    totalStops: stops.length,
    pendingStops: stops.filter((s) => s.status === 'pending').length,
    deliveredStops: stops.filter((s) => s.status === 'delivered').length,
    failedStops: stops.filter((s) => s.status === 'failed').length,
    totalMeals: stops.reduce((acc, s) => acc + (s.mealsCount || 0), 0),
    deliveredMeals: stops
      .filter((s) => s.status === 'delivered')
      .reduce((acc, s) => acc + (s.mealsCount || 0), 0),
    totalCashToCollect: stops
      .filter((s) => s.paymentMethod === 'cash')
      .reduce((acc, s) => acc + (s.amountToCollect || 0), 0),
    totalCashCollected: stops
      .filter((s) => s.status === 'delivered' && s.paymentMethod === 'cash')
      .reduce((acc, s) => acc + (s.amountToCollect || 0), 0),
    totalPrepaidOrders: stops.filter((s) => s.paymentMethod === 'prepaid').length,
    cashOrdersCount: stops.filter((s) => s.paymentMethod === 'cash').length,
  };

  return (
    <div 
      id="modal-driver-preview-overlay"
      className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
    >
      <div 
        id="modal-driver-preview-container"
        className="relative max-w-lg w-full flex flex-col items-center my-6"
      >
        {/* Floating Top Bar with Close */}
        <div className="w-full max-w-sm flex items-center justify-between mb-3 px-2 text-white">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-bold uppercase tracking-wider">Simulador Móvil Repartidor</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Device Frame */}
        <MobileFrame>
          {currentScreen === 'dashboard' && (
            <DashboardScreen
              driver={CURRENT_DRIVER}
              stops={stops}
              stats={stats}
              unreadNotificationsCount={0}
              urgentNotificationsCount={0}
              latestUrgentNotification={null}
              onOpenNotifications={() => {}}
              onOpenSimulator={() => {}}
              onNotificationAction={() => {}}
              onSelectStop={(stop) => {
                setSelectedStopId(stop.id);
                setCurrentScreen('detail');
              }}
              onViewSummary={() => setCurrentScreen('summary')}
              onLogout={() => onClose()}
            />
          )}

          {currentScreen === 'detail' && activeStop && (
            <DeliveryDetailScreen
              stop={activeStop}
              onBack={() => {
                setSelectedStopId(null);
                setCurrentScreen('dashboard');
              }}
              onDeliver={(stopId, receivedBy, cashCollected, notes) => {
                onDeliverStop(stopId, receivedBy, cashCollected, notes);
                setSelectedStopId(null);
                setCurrentScreen('dashboard');
              }}
              onReportIssue={(stopId, reason, note) => {
                onFailStop(stopId, reason, note);
                setSelectedStopId(null);
                setCurrentScreen('dashboard');
              }}
            />
          )}

          {currentScreen === 'summary' && (
            <ShiftSummaryScreen
              driver={CURRENT_DRIVER}
              stops={stops}
              stats={stats}
              onBack={() => setCurrentScreen('dashboard')}
              onCloseShift={() => {
                alert('Turno cerrado en el dispositivo móvil.');
                onClose();
              }}
            />
          )}
        </MobileFrame>
      </div>
    </div>
  );
};
