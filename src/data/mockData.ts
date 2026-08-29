import { DeliveryStop, DriverProfile } from '../types';

export const CURRENT_DRIVER: DriverProfile = {
  id: 'drv-01',
  name: 'Marcos Benítez',
  email: 'marcos.benitez@thehealthyclub.com.ar',
  phone: '+54 9 11 5421-9876',
  vehicle: 'Honda GLH 150',
  licensePlate: 'A 148 BCD',
  zone: 'Ruta 3: Palermo - Belgrano - Colegiales',
  shift: 'Turno Mañana (10:30 - 15:00 hs)',
};

export const INITIAL_STOPS: DeliveryStop[] = [
  {
    id: 'stop-01',
    orderNumber: 1,
    clientName: 'Valentina Rossi',
    clientPhone: '+5491145678901',
    address: 'Av. Santa Fe 3420',
    floorApt: 'Piso 7, Depto B',
    neighborhood: 'Palermo Soho',
    city: 'CABA',
    postalCode: 'C1425',
    coordinates: { lat: -34.5886, lng: -58.4168 },
    timeWindow: '11:00 - 11:30 hs',
    paymentMethod: 'cash',
    amountToCollect: 28500,
    status: 'pending',
    packageTitle: 'Pack 10 Viandas - Menú Semanal Fit',
    mealsCount: 10,
    thermalBagCode: 'VERDE-08',
    clientNotes: 'Tocar timbre 7B. Si no respondo en 2 minutos llamar al celular.',
    mealsList: [
      { name: 'Pechuga grillada con mix de quínoa y espinaca', calories: 420, category: 'Proteica' },
      { name: 'Salmón rosado con batatas asadas y romero', calories: 510, category: 'Keto' },
      { name: 'Wok de ternera magra con fideos de arroz y vegetales', calories: 450, category: 'Baja Grasa' },
      { name: 'Risotto integral de hongos de pino y parmesano', calories: 390, category: 'Vegetariana' },
      { name: 'Budín proteico de banana y chía (x2 snacks)', calories: 220, category: 'Snack' }
    ]
  },
  {
    id: 'stop-02',
    orderNumber: 2,
    clientName: 'Lucas Santoro',
    clientPhone: '+5491159871234',
    address: 'Av. Cabildo 1850',
    floorApt: 'Piso 3, Oficina 304',
    neighborhood: 'Belgrano',
    city: 'CABA',
    postalCode: 'C1428',
    coordinates: { lat: -34.5623, lng: -58.4561 },
    timeWindow: '11:40 - 12:10 hs',
    paymentMethod: 'prepaid',
    amountToCollect: 0,
    status: 'pending',
    packageTitle: 'Pack 5 Viandas - Almuerzos Oficina',
    mealsCount: 5,
    thermalBagCode: 'AZUL-14',
    clientNotes: 'Dejar en recepción con la guardia Carolina. Ya está abonado por Mercado Pago.',
    mealsList: [
      { name: 'Tartita integral de calabaza asada y queso brie', calories: 380, category: 'Veggie' },
      { name: 'Medallones de lentejas con ensalada tibia de remolacha', calories: 340, category: 'Veggie' },
      { name: 'Suprema napolitana saludable al horno con ensalada verde', calories: 440, category: 'Fit' },
      { name: 'Bowl de pollo teriyaki con arroz yamaní y semillas', calories: 460, category: 'High Protein' },
      { name: 'Pescado blanco con crocante de hierbas y puré de zanahoria', calories: 360, category: 'Baja Grasa' }
    ]
  },
  {
    id: 'stop-03',
    orderNumber: 3,
    clientName: 'Mariana Gómez Álvarez',
    clientPhone: '+5491167890123',
    address: 'Conde 1945',
    floorApt: 'Casa / Portón negro',
    neighborhood: 'Colegiales',
    city: 'CABA',
    postalCode: 'C1426',
    coordinates: { lat: -34.5772, lng: -58.4619 },
    timeWindow: '12:20 - 12:50 hs',
    paymentMethod: 'cash',
    amountToCollect: 42000,
    status: 'pending',
    packageTitle: 'Plan Mensual Quincenal (14 Viandas)',
    mealsCount: 14,
    thermalBagCode: 'VERDE-22',
    clientNotes: 'Cobrar en efectivo por favor. Paga con billetes de $20.000.',
    mealsList: [
      { name: 'Lasagna vegetal de berenjenas y ricota magra (x2)', calories: 390, category: 'Bajas Calorías' },
      { name: 'Lomo al malbec con papines andinos (x2)', calories: 480, category: 'Gourmet Fit' },
      { name: 'Pollo al curry suave con arroz basmati (x2)', calories: 430, category: 'Fit' },
      { name: 'Hamburguesas de garbanzos y espinaca (x2)', calories: 350, category: 'Veggie' },
      { name: 'Rolls de calabacín rellenos de ave y nueces (x2)', calories: 370, category: 'Keto' },
      { name: 'Sopa cremosa de calabaza y jengibre (x4)', calories: 180, category: 'Light' }
    ]
  },
  {
    id: 'stop-04',
    orderNumber: 4,
    clientName: 'Federico Balbi',
    clientPhone: '+5491133445566',
    address: 'Av. Callao 1420',
    floorApt: 'Piso 10, Depto A',
    neighborhood: 'Recoleta',
    city: 'CABA',
    postalCode: 'C1024',
    coordinates: { lat: -34.5935, lng: -58.3912 },
    timeWindow: '13:00 - 13:30 hs',
    paymentMethod: 'prepaid',
    amountToCollect: 0,
    status: 'pending',
    packageTitle: 'Pack 7 Viandas - Dieta Low Carb / Keto',
    mealsCount: 7,
    thermalBagCode: 'ROJA-03',
    clientNotes: 'Intercomunicador no funciona. Avisar por WhatsApp al llegar a la puerta.',
    mealsList: [
      { name: 'Bife de chorizo angus con verduras asadas', calories: 520, category: 'Keto' },
      { name: 'Pechuga a la mostaza dijon con brócoli al vapor', calories: 410, category: 'Keto' },
      { name: 'Omelette de claras con espinaca, champignones y queso', calories: 330, category: 'Keto' },
      { name: 'Salmón grille con espárragos y manteca de hierbas', calories: 540, category: 'Keto' },
      { name: 'Bowl keto de palta, huevo pochado y semillas', calories: 390, category: 'Keto' }
    ]
  },
  {
    id: 'stop-05',
    orderNumber: 5,
    clientName: 'Camila De la Torre',
    clientPhone: '+5491178906543',
    address: 'Av. Triunvirato 4230',
    floorApt: 'Piso 2, Depto 8',
    neighborhood: 'Villa Urquiza',
    city: 'CABA',
    postalCode: 'C1431',
    coordinates: { lat: -34.5759, lng: -58.4842 },
    timeWindow: '13:45 - 14:15 hs',
    paymentMethod: 'cash',
    amountToCollect: 19800,
    status: 'pending',
    packageTitle: 'Pack 6 Viandas - Almuerzos Saludables',
    mealsCount: 6,
    thermalBagCode: 'AMARILLA-11',
    clientNotes: 'Cobrar en efectivo exacto ($19.800).',
    mealsList: [
      { name: 'Milanesa de berenjena al horno con puré mixto', calories: 350, category: 'Vegetariana' },
      { name: 'Pollo grillado con vegetales al wok y sésamo', calories: 410, category: 'Fit' },
      { name: 'Pastel de papa magro con carne vacuna y calabaza', calories: 460, category: 'Casero Fit' },
      { name: 'Ensalada de quínoa real, palta y langostinos', calories: 390, category: 'Gourmet' }
    ]
  },
  {
    id: 'stop-06',
    orderNumber: 6,
    clientName: 'Ignacio Roldán',
    clientPhone: '+5491122334455',
    address: 'Juramento 2150',
    floorApt: 'PB Local "Studio 4"',
    neighborhood: 'Belgrano Chico',
    city: 'CABA',
    postalCode: 'C1428',
    coordinates: { lat: -34.5589, lng: -58.4485 },
    timeWindow: '14:25 - 14:55 hs',
    paymentMethod: 'prepaid',
    amountToCollect: 0,
    status: 'pending',
    packageTitle: 'Pack 10 Viandas Deportivas Hi-Protein',
    mealsCount: 10,
    thermalBagCode: 'AZUL-02',
    clientNotes: 'Dejar en el mostrador del gimnasio a nombre de Nacho.',
    mealsList: [
      { name: 'Doble porción de pechuga grille con arroz integral y brócoli', calories: 580, category: 'Hi-Protein' },
      { name: 'Hamburguesas de ternera magra con puré de batatas', calories: 530, category: 'Hi-Protein' },
      { name: 'Atún fresco sellado con quínoa y palta', calories: 490, category: 'Hi-Protein' },
      { name: 'Pastel de batata y carne magra', calories: 510, category: 'Hi-Protein' }
    ]
  }
];

export const FAILURE_REASONS: { key: import('../types').FailureReason; label: string; description: string; icon: string }[] = [
  { 
    key: 'no_answer', 
    label: 'Cliente no atiende / Ausente', 
    description: 'Se llamó al timbre y celular sin respuesta luego de 10 min.',
    icon: 'PhoneOff' 
  },
  { 
    key: 'wrong_address', 
    label: 'Dirección incorrecta / Inexistente', 
    description: 'El número o piso no coincide o la zona está cerrada.',
    icon: 'MapPinOff' 
  },
  { 
    key: 'rejected', 
    label: 'Cliente rechazó el pedido', 
    description: 'No contaba con el dinero o solicitó cancelación en puerta.',
    icon: 'XCircle' 
  },
  { 
    key: 'rescheduled', 
    label: 'Reprogramado con Base', 
    description: 'El cliente acordó con atención al cliente entrega en otro horario.',
    icon: 'Clock' 
  },
  { 
    key: 'other', 
    label: 'Otro inconveniente', 
    description: 'Problema mecánico, corte de calle o fuerza mayor.',
    icon: 'AlertTriangle' 
  }
];
