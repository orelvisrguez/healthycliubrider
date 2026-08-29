import React, { useState, useMemo } from 'react';
import { 
  X, 
  Package, 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  DollarSign, 
  Plus, 
  Trash2, 
  Sparkles, 
  CheckCircle2, 
  Banknote, 
  CreditCard,
  UtensilsCrossed,
  FileText,
  ShieldCheck,
  Building,
  Navigation
} from 'lucide-react';
import { DeliveryStop, PaymentMethod, MealItem } from '../../types';

interface NewOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveOrder: (newOrder: DeliveryStop) => Promise<void>;
  existingOrdersCount?: number;
}

// Neighborhood coordinate references in CABA / AMBA for instant map plotting
const NEIGHBORHOOD_COORDS: Record<string, { lat: number; lng: number; postalCode: string }> = {
  'Palermo Soho': { lat: -34.5885, lng: -58.4285, postalCode: 'C1414' },
  'Palermo Hollywood': { lat: -34.5815, lng: -58.4350, postalCode: 'C1414' },
  'Palermo Chico': { lat: -34.5775, lng: -58.4060, postalCode: 'C1425' },
  'Recoleta': { lat: -34.5880, lng: -58.3930, postalCode: 'C1122' },
  'Belgrano R': { lat: -34.5680, lng: -58.4610, postalCode: 'C1428' },
  'Belgrano C': { lat: -34.5605, lng: -58.4520, postalCode: 'C1428' },
  'Las Cañitas': { lat: -34.5710, lng: -58.4320, postalCode: 'C1426' },
  'Colegiales': { lat: -34.5770, lng: -58.4480, postalCode: 'C1426' },
  'Núñez': { lat: -34.5450, lng: -58.4650, postalCode: 'C1429' },
  'Villa Crespo': { lat: -34.5980, lng: -58.4410, postalCode: 'C1414' },
  'Caballito': { lat: -34.6180, lng: -58.4430, postalCode: 'C1405' },
  'Almagro': { lat: -34.6110, lng: -58.4210, postalCode: 'C1177' },
  'Puerto Madero': { lat: -34.6110, lng: -58.3630, postalCode: 'C1107' },
  'San Telmo': { lat: -34.6210, lng: -58.3720, postalCode: 'C1063' },
  'Vicente López (GBA Norte)': { lat: -34.5310, lng: -58.4820, postalCode: 'B1638' },
  'Olivos (GBA Norte)': { lat: -34.5120, lng: -58.4980, postalCode: 'B1636' },
  'San Isidro (GBA Norte)': { lat: -34.4720, lng: -58.5280, postalCode: 'B1642' }
};

const SUGGESTED_MEALS = [
  { name: 'Bowl de Salmón Teriyaki con Arroz Yaki & Palta', category: 'Bowl', calories: 540 },
  { name: 'Pechuga Grill con Vegetales Asados & Hummus', category: 'Proteico', calories: 480 },
  { name: 'Wok de Quinoa, Tofu Crocante & Sésamo Tostado', category: 'Veggie', calories: 420 },
  { name: 'Wrap Integral de Pollo Grill & Hojas Verdes', category: 'Wrap', calories: 460 },
  { name: 'Milanesa de Peceto al Horno con Puré Rústico', category: 'Clásico Fit', calories: 510 },
  { name: 'Tartita Rústica de Calabaza, Espinaca & Ricota', category: 'Tarta', calories: 390 },
  { name: 'Bowl Proteico de Lentejas, Huevo Poché & Verdeo', category: 'Bowl', calories: 450 },
  { name: 'Risotto Fit de Hongos Portobello & Parmesano', category: 'Gourmet', calories: 470 },
  { name: 'Pescado Blanco en Papillote con Papines al Romero', category: 'Pesca', calories: 410 },
  { name: 'Burger Veggie de Garbanzos con Coleslaw Fit', category: 'Burger', calories: 430 },
];

export const NewOrderModal: React.FC<NewOrderModalProps> = ({
  isOpen,
  onClose,
  onSaveOrder,
  existingOrdersCount = 10,
}) => {
  // Client info state
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('+54 9 11 ');
  const [clientEmail, setClientEmail] = useState<string>('');
  
  // Address state
  const [address, setAddress] = useState<string>('');
  const [floorApt, setFloorApt] = useState<string>('');
  const [neighborhood, setNeighborhood] = useState<string>('Palermo Soho');
  const [timeWindow, setTimeWindow] = useState<string>('11:30 - 13:30 hs');

  // Meal pack state
  const [packageTitle, setPackageTitle] = useState<string>('Pack Ejecutivo 5 Viandas Fit');
  const [mealsList, setMealsList] = useState<MealItem[]>([
    { name: 'Bowl de Salmón Teriyaki con Arroz Yaki & Palta', category: 'Bowl', calories: 540 },
    { name: 'Pechuga Grill con Vegetales Asados & Hummus', category: 'Proteico', calories: 480 },
    { name: 'Wok de Quinoa, Tofu Crocante & Sésamo Tostado', category: 'Veggie', calories: 420 },
    { name: 'Tartita Rústica de Calabaza, Espinaca & Ricota', category: 'Tarta', calories: 390 },
    { name: 'Milanesa de Peceto al Horno con Puré Rústico', category: 'Clásico Fit', calories: 510 },
  ]);
  const [newMealInput, setNewMealInput] = useState<string>('');

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('prepaid');
  const [amountToCollect, setAmountToCollect] = useState<number>(42500);

  // Delivery logistics state
  const [thermalBagCode, setThermalBagCode] = useState<string>(() => `THC-${Math.floor(800 + Math.random() * 190)}`);
  const [clientNotes, setClientNotes] = useState<string>('Tocar timbre, si no atiende dejar en recepción.');

  // Form submitting state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Auto generated order number
  const nextOrderNumber = useMemo(() => {
    return 1000 + existingOrdersCount + 1;
  }, [existingOrdersCount]);

  if (!isOpen) return null;

  const handleAddCustomMeal = () => {
    if (!newMealInput.trim()) return;
    setMealsList((prev) => [
      ...prev,
      { name: newMealInput.trim(), category: 'Personalizada', calories: 450 }
    ]);
    setNewMealInput('');
  };

  const handleAddSuggestedMeal = (meal: { name: string; category: string; calories: number }) => {
    setMealsList((prev) => [...prev, meal]);
  };

  const handleRemoveMeal = (index: number) => {
    setMealsList((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!clientName.trim()) {
      setErrorMessage('Por favor ingresa el nombre y apellido del cliente.');
      return;
    }

    if (!address.trim()) {
      setErrorMessage('Por favor ingresa la dirección de entrega (calle y número).');
      return;
    }

    if (mealsList.length === 0) {
      setErrorMessage('Debes incluir al menos 1 vianda en el pedido.');
      return;
    }

    // Get neighborhood coordinates with small random jitter for realistic street distribution
    const geoRef = NEIGHBORHOOD_COORDS[neighborhood] || { lat: -34.5885, lng: -58.4285, postalCode: 'C1414' };
    const jitterLat = (Math.random() - 0.5) * 0.008;
    const jitterLng = (Math.random() - 0.5) * 0.008;

    const newOrder: DeliveryStop = {
      id: `ord-real-${Date.now()}`,
      orderNumber: nextOrderNumber,
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim() || '+54 9 11 4000-0000',
      clientEmail: clientEmail.trim() || undefined,
      address: address.trim(),
      floorApt: floorApt.trim() || undefined,
      neighborhood: neighborhood,
      city: 'CABA',
      postalCode: geoRef.postalCode,
      coordinates: {
        lat: Number((geoRef.lat + jitterLat).toFixed(6)),
        lng: Number((geoRef.lng + jitterLng).toFixed(6)),
      },
      timeWindow: timeWindow,
      paymentMethod: paymentMethod,
      amountToCollect: paymentMethod === 'cash' ? Number(amountToCollect) : 0,
      status: 'pending',
      packageTitle: packageTitle.trim() || `Pack ${mealsList.length} Viandas Saludables`,
      mealsCount: mealsList.length,
      mealsList: mealsList,
      thermalBagCode: thermalBagCode.trim() || 'THC-00',
      clientNotes: clientNotes.trim() || undefined,
    };

    try {
      setIsSubmitting(true);
      await onSaveOrder(newOrder);
      setIsSubmitting(false);
      onClose();
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMessage(err.message || 'Error al guardar el pedido en la base de datos Firestore.');
    }
  };

  return (
    <div 
      id="new-order-modal-backdrop"
      className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div 
        id="new-order-modal-container"
        className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-3xl overflow-hidden flex flex-col my-auto max-h-[92vh] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Modal Header */}
        <div className="bg-stone-900 text-white px-6 py-5 flex items-center justify-between border-b border-stone-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black tracking-tight text-white">Crear Nuevo Pedido / Cliente</h3>
                <span className="px-2 py-0.5 rounded-md bg-emerald-500 text-stone-950 font-mono text-xs font-black">
                  #{nextOrderNumber}
                </span>
              </div>
              <p className="text-xs text-stone-400 font-medium">
                Carga de pedido en tiempo real sincronizado directamente con Firebase Firestore
              </p>
            </div>
          </div>

          <button
            id="btn-close-new-order-modal"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Section 1: Client Information */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-stone-900 font-bold text-xs uppercase tracking-wider">
              <User className="w-4 h-4 text-emerald-600" />
              <span>1. Datos del Cliente & Contacto</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Nombre y Apellido <span className="text-emerald-600">*</span>
                </label>
                <input
                  id="input-client-name"
                  type="text"
                  required
                  placeholder="ej. Valentina Rossi"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 font-medium transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Teléfono / WhatsApp <span className="text-emerald-600">*</span>
                </label>
                <input
                  id="input-client-phone"
                  type="tel"
                  required
                  placeholder="ej. +54 9 11 4892-1100"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 font-medium transition-all"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Correo Electrónico (Opcional para recibo)
                </label>
                <input
                  id="input-client-email"
                  type="email"
                  placeholder="ej. valentina.rossi@gmail.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 font-medium transition-all"
                />
              </div>
            </div>
          </div>

          <div className="h-px bg-stone-100" />

          {/* Section 2: Delivery Location & Schedule */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-stone-900 font-bold text-xs uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>2. Dirección de Entrega & Franja Horaria</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Calle y Número <span className="text-emerald-600">*</span>
                </label>
                <input
                  id="input-client-address"
                  type="text"
                  required
                  placeholder="ej. Av. del Libertador 4850"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 font-medium transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Piso / Depto / Oficina
                </label>
                <input
                  id="input-client-floor"
                  type="text"
                  placeholder="ej. Piso 7 Depto B"
                  value={floorApt}
                  onChange={(e) => setFloorApt(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 font-medium transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Barrio / Zona <span className="text-emerald-600">*</span>
                </label>
                <select
                  id="select-client-neighborhood"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 font-medium transition-all"
                >
                  {Object.keys(NEIGHBORHOOD_COORDS).map((nb) => (
                    <option key={nb} value={nb}>
                      {nb}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Franja Horaria de Entrega <span className="text-emerald-600">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    '11:30 - 13:30 hs',
                    '12:00 - 14:00 hs',
                    '13:00 - 15:00 hs',
                    '18:30 - 20:30 hs'
                  ].map((fw) => (
                    <button
                      type="button"
                      key={fw}
                      onClick={() => setTimeWindow(fw)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-all text-center ${
                        timeWindow === fw
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {fw}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-stone-100" />

          {/* Section 3: Viandas & Healthy Pack Details */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-stone-900 font-bold text-xs uppercase tracking-wider">
                <UtensilsCrossed className="w-4 h-4 text-emerald-600" />
                <span>3. Viandas & Menú Saludable ({mealsList.length} platos)</span>
              </div>

              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {mealsList.length} Viandas cargadas
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Título del Pack
                </label>
                <input
                  id="input-package-title"
                  type="text"
                  placeholder="ej. Pack Ejecutivo 5 Viandas Fit"
                  value={packageTitle}
                  onChange={(e) => setPackageTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 font-medium transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Código de Bolsa Térmica
                </label>
                <input
                  id="input-thermal-bag"
                  type="text"
                  placeholder="ej. THC-942"
                  value={thermalBagCode}
                  onChange={(e) => setThermalBagCode(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 font-medium transition-all"
                />
              </div>
            </div>

            {/* Meals List */}
            <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
              <label className="block text-[11px] font-bold text-stone-600 uppercase tracking-wider">
                Platos incluidos en la entrega:
              </label>

              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {mealsList.map((meal, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-xs shadow-2xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-stone-800 truncate">{meal.name}</span>
                      {meal.calories && (
                        <span className="text-[10px] text-stone-400 font-mono hidden sm:inline">
                          ({meal.calories} kcal)
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveMeal(idx)}
                      className="text-stone-400 hover:text-rose-600 p-1 transition-colors"
                      title="Eliminar plato"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Custom Meal Input */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Escribir nombre de vianda personalizada..."
                  value={newMealInput}
                  onChange={(e) => setNewMealInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddCustomMeal();
                    }
                  }}
                  className="flex-1 px-3 py-1.5 text-xs rounded-xl bg-white border border-stone-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={handleAddCustomMeal}
                  className="px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar</span>
                </button>
              </div>

              {/* Quick Suggestions Chips */}
              <div className="pt-2">
                <span className="text-[10px] text-stone-400 font-semibold block mb-1.5">
                  Sugerencias rápidas del menú semanal:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_MEALS.slice(0, 5).map((sugg, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => handleAddSuggestedMeal(sugg)}
                      className="px-2 py-0.5 rounded-md bg-white hover:bg-emerald-50 hover:border-emerald-300 border border-stone-200 text-stone-600 hover:text-emerald-800 text-[10px] font-medium transition-colors flex items-center gap-1"
                    >
                      <span>+ {sugg.name.split(' con ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-stone-100" />

          {/* Section 4: Payment & Notes */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-stone-900 font-bold text-xs uppercase tracking-wider">
              <Banknote className="w-4 h-4 text-emerald-600" />
              <span>4. Cobro, Facturación & Instrucciones</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Método de Pago
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('prepaid')}
                    className={`p-2.5 rounded-xl border flex flex-col items-start gap-1 transition-all ${
                      paymentMethod === 'prepaid'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500/20'
                        : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs">
                      <CreditCard className="w-4 h-4 text-emerald-600" />
                      <span>Prepago</span>
                    </div>
                    <span className="text-[10px] text-stone-500">Mercado Pago / MP / Web ($0 a cobrar)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`p-2.5 rounded-xl border flex flex-col items-start gap-1 transition-all ${
                      paymentMethod === 'cash'
                        ? 'bg-amber-50 border-amber-500 text-amber-950 ring-1 ring-amber-500/20'
                        : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs">
                      <DollarSign className="w-4 h-4 text-amber-600" />
                      <span>Efectivo</span>
                    </div>
                    <span className="text-[10px] text-stone-500">Cobro contra entrega (Repartidor)</span>
                  </button>
                </div>
              </div>

              {/* Amount to collect */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Monto a Cobrar por Repartidor (AR$)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 font-bold text-xs">
                    $
                  </span>
                  <input
                    id="input-amount-to-collect"
                    type="number"
                    disabled={paymentMethod === 'prepaid'}
                    value={paymentMethod === 'prepaid' ? 0 : amountToCollect}
                    onChange={(e) => setAmountToCollect(Number(e.target.value))}
                    className="w-full pl-8 pr-4 py-2 text-xs font-bold rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 disabled:opacity-60 disabled:bg-stone-100 transition-all font-mono"
                  />
                </div>
                <p className="text-[10px] text-stone-400 mt-1">
                  {paymentMethod === 'prepaid' 
                    ? 'El pedido ya fue abonado digitalmente.' 
                    : `El repartidor deberá rendir AR$ ${amountToCollect.toLocaleString('es-AR')} en efectivo.`}
                </p>
              </div>

              {/* Special Delivery Instructions */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Notas Especiales / Instrucciones para el Repartidor
                </label>
                <textarea
                  rows={2}
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  placeholder="ej. Tocar timbre 7B. Si no responde dejar en portería y avisar por WhatsApp."
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 font-medium transition-all resize-none"
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-stone-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 text-xs font-bold transition-all"
            >
              Cancelar
            </button>

            <button
              id="btn-submit-real-order"
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-50 text-white text-xs font-black transition-all flex items-center gap-2 shadow-sm shadow-emerald-600/30"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Guardando en Firestore...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Guardar Pedido Real en Base de Datos</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
