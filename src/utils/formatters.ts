export function formatARS(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(amount).replace('ARS', '').trim();
}

export function formatFullARS(amount: number): string {
  return `$ ${amount.toLocaleString('es-AR')}`;
}

export function getCurrentArgentineDate(): string {
  const date = new Date();
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  };
  const formatted = date.toLocaleDateString('es-AR', options);
  // Capitalize first letter
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function getMapsUrl(address: string, city: string = 'CABA, Argentina'): string {
  const query = encodeURIComponent(`${address}, ${city}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function getWazeUrl(address: string, city: string = 'CABA, Argentina'): string {
  const query = encodeURIComponent(`${address}, ${city}`);
  return `https://waze.com/ul?q=${query}&navigate=yes`;
}

export function getWhatsAppUrl(phone: string, clientName: string, stopNumber: number, address: string): string {
  // Clean phone number
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const message = encodeURIComponent(
    `¡Hola ${clientName}! 🥗 Soy Marcos de The Healthy Club. Estoy en camino con tu pedido de viandas (#${stopNumber}) a ${address}. Llego en 5-10 minutos aproximadamente. ¡Gracias!`
  );
  return `https://wa.me/${cleanPhone}?text=${message}`;
}
