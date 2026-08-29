import { AppNotification, DeliveryStop } from '../types';

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-init-1',
    title: 'Ruta 3 Matutina Asignada',
    message: 'Se cargaron 6 pedidos en tu hoja de ruta para la zona Palermo - Belgrano - Colegiales. Primera entrega: 11:00 hs.',
    timestamp: '10:30 hs',
    createdAt: Date.now() - 3600000,
    type: 'route_assignment',
    priority: 'normal',
    read: true,
    sender: 'Base Logística Central',
    action: {
      type: 'open_summary',
      label: 'Ver Hoja de Ruta',
    },
  },
  {
    id: 'notif-init-2',
    title: 'Protocolo de Cadena de Frío',
    message: 'Temperatura actual en CABA: 26°C. Recordá mantener los cierres herméticos de las bolsas térmicas cerrados entre parada y parada.',
    timestamp: '10:45 hs',
    createdAt: Date.now() - 2700000,
    type: 'base_broadcast',
    priority: 'normal',
    read: true,
    sender: 'Control de Calidad',
  },
];

// Mock Stop #7 ready to be assigned dynamically via push
export const MOCK_NEW_STOP_7: DeliveryStop = {
  id: 'stop-07',
  orderNumber: 7,
  clientName: 'Lucía Mendez',
  clientPhone: '+5491133221100',
  address: 'Honduras 5120',
  floorApt: 'Piso 2, Depto A',
  neighborhood: 'Palermo Hollywood',
  city: 'CABA',
  postalCode: 'C1414',
  coordinates: { lat: -34.5855, lng: -58.4312 },
  timeWindow: '13:45 - 14:15 hs',
  paymentMethod: 'cash',
  amountToCollect: 34500,
  status: 'pending',
  packageTitle: 'Pack 8 Viandas - Menú Premium High Protein',
  mealsCount: 8,
  thermalBagCode: 'AZUL-33',
  clientNotes: 'Timbre 2A. Si está el portón abierto pasar directo al hall.',
  mealsList: [
    { name: 'Ojo de bife magro con puré de boniato y espárragos', calories: 490, category: 'Proteica' },
    { name: 'Pollo mediterráneo con tomates secos y olivas', calories: 440, category: 'Keto' },
    { name: 'Wok de quínoa con vegetales crocantes y tofu', calories: 380, category: 'Veggie' },
    { name: 'Pastel de calabaza y carne braseada light', calories: 420, category: 'Fit' },
  ],
};

export interface NotificationScenarioPreset {
  id: string;
  name: string;
  category: string;
  description: string;
  generateNotification: () => AppNotification;
}

export const NOTIFICATION_PRESETS: NotificationScenarioPreset[] = [
  {
    id: 'preset-new-stop',
    name: '➕ Nueva Parada Asignada (#7)',
    category: 'Asignación de Ruta',
    description: 'La base asigna un nuevo pedido urgente en Palermo Hollywood (Lucía Mendez)',
    generateNotification: () => {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} hs`;
      return {
        id: `notif-${Date.now()}`,
        title: '¡Nueva Parada Sumada a tu Ruta! (#7)',
        message: 'Base asignó un nuevo pedido: Lucía Mendez (Honduras 5120, Palermo Hollywood). 8 viandas. Bolsa AZUL-33. Cobrar $34.500.',
        timestamp: timeStr,
        createdAt: Date.now(),
        type: 'route_assignment',
        priority: 'urgent',
        read: false,
        sender: 'Despacho Logística Central',
        action: {
          type: 'add_stop',
          label: 'Aceptar y Sumar a Mi Ruta',
          stopId: 'stop-07',
          newStopData: MOCK_NEW_STOP_7,
        },
      };
    },
  },
  {
    id: 'preset-urgent-address',
    name: '⚠️ Cambio Urgente de Instrucción (#1)',
    category: 'Modificación Urgente',
    description: 'Cliente Valentina Rossi avisa cambio de portería para entrega',
    generateNotification: () => {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} hs`;
      return {
        id: `notif-${Date.now()}`,
        title: 'URGENTE: Cambio en Parada #1 (Valentina Rossi)',
        message: 'El cliente avisó por WhatsApp: "Surgió imprevisto y bajé 10 min. Dejar paquete en portería con Don Carlos. No subir al 7B".',
        timestamp: timeStr,
        createdAt: Date.now(),
        type: 'urgent_alert',
        priority: 'urgent',
        read: false,
        sender: 'Atención al Cliente The Healthy Club',
        action: {
          type: 'view_stop',
          label: 'Ver Detalle de Parada #1',
          stopId: 'stop-01',
        },
      };
    },
  },
  {
    id: 'preset-payment-mercadopago',
    name: '💳 Pago Online Acreditado (#3)',
    category: 'Actualización de Cobro',
    description: 'Mariana Gómez abonó por transferencia. No cobrar efectivo.',
    generateNotification: () => {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} hs`;
      return {
        id: `notif-${Date.now()}`,
        title: 'Aviso de Pago: Pedido #3 Ya Pagado Online',
        message: 'Mariana Gómez abonó $42.000 por Mercado Pago / Transferencia. NO COBRAR EFECTIVO en puerta. Se actualizó el estado a Pago Electrónico.',
        timestamp: timeStr,
        createdAt: Date.now(),
        type: 'payment_status',
        priority: 'high',
        read: false,
        sender: 'Tesor منطق Cobranzas',
        action: {
          type: 'update_payment',
          label: 'Actualizar Parada #3 a Mercado Pago',
          stopId: 'stop-03',
          updatedData: {
            paymentMethod: 'prepaid',
            amountToCollect: 0,
          },
        },
      };
    },
  },
  {
    id: 'preset-traffic-alert',
    name: '🚦 Alerta de Tránsito en Belgrano',
    category: 'Tránsito y Desvíos',
    description: 'Demoras por corte en Av. Cabildo. Sugerencia de ruta.',
    generateNotification: () => {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} hs`;
      return {
        id: `notif-${Date.now()}`,
        title: 'Alerta de Tránsito: Corte en Av. Cabildo y Juramento',
        message: 'Congestión severa hacia el norte. Base recomienda desviar por Av. Cramer o Av. Del Libertador para las paradas #2 y #5.',
        timestamp: timeStr,
        createdAt: Date.now(),
        type: 'route_update',
        priority: 'high',
        read: false,
        sender: 'Monitoreo de Rutas GPS',
        action: {
          type: 'dismiss',
          label: 'Entendido, tomo desvío',
        },
      };
    },
  },
  {
    id: 'preset-cold-chain',
    name: '❄️ Recordatorio: Cadena de Frío y Bolsas',
    category: 'Calidad de Alimentos',
    description: 'Alerta sobre refrigeración de viandas con pescado y lácteos',
    generateNotification: () => {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} hs`;
      return {
        id: `notif-${Date.now()}`,
        title: 'Control de Calidad: Mantener Cierre Hermético',
        message: 'Día caluroso. Verificar que las viandas de salmón (Parada #1) y supremas mantengan contacto directo con los geles refrigerantes en la bolsa térmica.',
        timestamp: timeStr,
        createdAt: Date.now(),
        type: 'base_broadcast',
        priority: 'normal',
        read: false,
        sender: 'Nutrición y Calidad Bromatológica',
      };
    },
  },
  {
    id: 'preset-shift-support',
    name: '🏢 Mensaje de Base: Coordinación de Cierre',
    category: 'Comunicación de Base',
    description: 'Instrucciones para la entrega de bolsas térmicas y rendición',
    generateNotification: () => {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} hs`;
      return {
        id: `notif-${Date.now()}`,
        title: 'Coordinación: Rendición de Cajas en Base Chacarita',
        message: 'Al completar la última parada, dirigirse a Base Chacarita (Santos Dumont 3420) para devolver las bolsas térmicas vacías y rendir el efectivo recaudado.',
        timestamp: timeStr,
        createdAt: Date.now(),
        type: 'base_broadcast',
        priority: 'normal',
        read: false,
        sender: 'Jefatura de Operaciones',
        action: {
          type: 'open_summary',
          label: 'Ver Resumen de Rendición',
        },
      };
    },
  },
];
