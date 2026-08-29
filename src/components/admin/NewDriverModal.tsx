import React, { useState } from 'react';
import { 
  X, 
  UserPlus, 
  Bike, 
  Car, 
  Truck, 
  Phone, 
  Mail, 
  MapPin, 
  Package, 
  Clock, 
  ShieldCheck,
  Check
} from 'lucide-react';
import { AdminDriver, VehicleType, DriverStatus } from '../../types';

interface NewDriverModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddDriver: (driver: AdminDriver) => void;
}

export const NewDriverModal: React.FC<NewDriverModalProps> = ({
  isOpen,
  onClose,
  onAddDriver,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+54 9 11 ');
  const [email, setEmail] = useState('');
  const [vehicle, setVehicle] = useState<VehicleType>('moto');
  const [licensePlate, setLicensePlate] = useState('');
  const [zone, setZone] = useState('Palermo • Belgrano • Colegiales');
  const [shift, setShift] = useState('Turno Mañana (10:00 - 15:00 hs)');
  const [maxBagCapacity, setMaxBagCapacity] = useState<number>(20);
  const [status, setStatus] = useState<DriverStatus>('disponible');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newDriver: AdminDriver = {
      id: `drv-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@thehealthyclub.com.ar`,
      vehicle,
      licensePlate: licensePlate.trim().toUpperCase() || (vehicle === 'bici' ? 'ECO-01' : 'A 000 XYZ'),
      zone,
      shift,
      status,
      maxBagCapacity: Number(maxBagCapacity) || 20,
      completedTodayCount: 0,
      rating: 5.0,
      activeSince: new Date().toISOString().split('T')[0],
    };

    onAddDriver(newDriver);
    onClose();

    // Reset fields
    setName('');
    setPhone('+54 9 11 ');
    setEmail('');
    setLicensePlate('');
  };

  return (
    <div 
      id="modal-new-driver-overlay"
      className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
    >
      <div 
        id="modal-new-driver-card"
        className="bg-white rounded-2xl border border-stone-200 shadow-2xl max-w-xl w-full overflow-hidden transition-all my-8"
      >
        {/* Modal Header */}
        <div className="bg-emerald-700 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight">Registrar Nuevo Repartidor</h3>
              <p className="text-xs text-emerald-100">
                Alta en el sistema de logística de The Healthy Club
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Nombre y Apellido */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
              Nombre Completo *
            </label>
            <input
              id="input-driver-name"
              type="text"
              required
              placeholder="Ej. Matías Ezequiel Gómez"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium"
            />
          </div>

          {/* Teléfono & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-stone-400" />
                Teléfono / WhatsApp *
              </label>
              <input
                id="input-driver-phone"
                type="text"
                required
                placeholder="+54 9 11 5566-7788"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-stone-400" />
                Correo Electrónico
              </label>
              <input
                id="input-driver-email"
                type="email"
                placeholder="repartidor@thehealthyclub.com.ar"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium"
              />
            </div>
          </div>

          {/* Tipo de Vehículo Selector */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              Tipo de Vehículo *
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { type: 'moto' as VehicleType, label: 'Moto', icon: Bike },
                { type: 'bici' as VehicleType, label: 'Bici / Cargo', icon: Bike },
                { type: 'auto' as VehicleType, label: 'Auto', icon: Car },
                { type: 'utilitario' as VehicleType, label: 'Utilitario', icon: Truck },
              ].map((v) => {
                const Icon = v.icon;
                const isSelected = vehicle === v.type;
                return (
                  <button
                    key={v.type}
                    type="button"
                    onClick={() => {
                      setVehicle(v.type);
                      if (v.type === 'moto') setMaxBagCapacity(20);
                      if (v.type === 'bici') setMaxBagCapacity(14);
                      if (v.type === 'auto') setMaxBagCapacity(35);
                      if (v.type === 'utilitario') setMaxBagCapacity(50);
                    }}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-bold transition-all ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                        : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-1 ${isSelected ? 'text-emerald-700' : 'text-stone-400'}`} />
                    <span>{v.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Patente & Capacidad */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                Patente / Matrícula
              </label>
              <input
                id="input-driver-plate"
                type="text"
                placeholder="Ej. A 148 BCD o AF 320 KL"
                value={licensePlate}
                onChange={(e) => setLicensePlate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-mono font-bold uppercase"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Package className="w-3.5 h-3.5 text-stone-400" />
                Capacidad Máxima (Viandas)
              </label>
              <input
                id="input-driver-capacity"
                type="number"
                min="5"
                max="80"
                value={maxBagCapacity}
                onChange={(e) => setMaxBagCapacity(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-bold"
              />
            </div>
          </div>

          {/* Zona Asignada & Turno */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-stone-400" />
                Zona Principal CABA
              </label>
              <select
                id="select-driver-zone"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium bg-white"
              >
                <option value="Palermo • Belgrano • Colegiales">Palermo • Belgrano • Colegiales</option>
                <option value="Recoleta • Barrio Norte • Retiro">Recoleta • Barrio Norte • Retiro</option>
                <option value="Caballito • Almagro • Boedo">Caballito • Almagro • Boedo</option>
                <option value="Núñez • Saavedra • V. Urquiza">Núñez • Saavedra • V. Urquiza</option>
                <option value="San Telmo • Puerto Madero • Centro">San Telmo • Puerto Madero • Centro</option>
                <option value="Villa Devoto • Villa del Parque">Villa Devoto • Villa del Parque</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-stone-400" />
                Turno Asignado
              </label>
              <select
                id="select-driver-shift"
                value={shift}
                onChange={(e) => setShift(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium bg-white"
              >
                <option value="Turno Mañana (10:00 - 15:00 hs)">Turno Mañana (10:00 - 15:00 hs)</option>
                <option value="Turno Tarde (13:00 - 18:00 hs)">Turno Tarde (13:00 - 18:00 hs)</option>
                <option value="Turno Completo (09:30 - 17:30 hs)">Turno Completo (09:30 - 17:30 hs)</option>
              </select>
            </div>
          </div>

          {/* Estado Inicial */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
              Estado Inicial
            </label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-xs font-bold text-stone-700 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="disponible"
                  checked={status === 'disponible'}
                  onChange={() => setStatus('disponible')}
                  className="text-emerald-600 focus:ring-emerald-500"
                />
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">Disponible</span>
              </label>
              <label className="flex items-center gap-2 text-xs font-bold text-stone-700 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="inactivo"
                  checked={status === 'inactivo'}
                  onChange={() => setStatus('inactivo')}
                  className="text-emerald-600 focus:ring-emerald-500"
                />
                <span className="px-2 py-0.5 rounded bg-stone-100 text-stone-600">Inactivo</span>
              </label>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-stone-200 text-xs font-bold text-stone-600 hover:bg-stone-50 transition-all"
            >
              Cancelar
            </button>
            <button
              id="btn-submit-new-driver"
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm shadow-emerald-600/20 flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Guardar Repartidor</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
