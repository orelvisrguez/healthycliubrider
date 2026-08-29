import { AuthUser } from '../types';

export const ARGENTINA_MOCK_USERS: AuthUser[] = [
  // Administrador Principal
  {
    id: 'user-admin-orelvis',
    name: 'Orelvis Rodriguez',
    email: 'orelvis.rguez@gmail.com',
    password: 'healthy2026',
    role: 'admin',
    roleLabel: 'Administrador General & Despacho Central',
    branch: 'Sede Central & Logística CABA',
    phone: '+54 9 11 4455-9900',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    zone: 'Sede Central CABA & AMBA',
    createdAt: '2024-01-01',
    lastLogin: 'Hoy, 08:30 hs'
  },
  // Administradores Logísticos Centrales
  {
    id: 'user-admin-1',
    name: 'Florencia Pérez',
    email: 'admin@thehealthyclub.com.ar',
    password: 'healthy2026',
    role: 'admin',
    roleLabel: 'Jefa de Operaciones & Despacho CABA',
    branch: 'Base Central Logística Chacarita',
    phone: '+54 9 11 4455-8899',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    zone: 'Sede Central CABA & AMBA',
    createdAt: '2024-01-15',
    lastLogin: 'Hoy, 08:30 hs'
  },
  {
    id: 'user-admin-2',
    name: 'Lucas Romero',
    email: 'lucas.romero@thehealthyclub.com.ar',
    password: 'healthy2026',
    role: 'admin',
    roleLabel: 'Coordinador de Rutas & Flota Norte',
    branch: 'Base Belgrano / Colegiales',
    phone: '+54 9 11 5566-7788',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    zone: 'Corredor Norte (Belgrano / Núñez / Saavedra)',
    createdAt: '2024-03-10',
    lastLogin: 'Hoy, 09:15 hs'
  },

  // Repartidores de Flota Activos (Drivers)
  {
    id: 'user-driver-1',
    name: 'Marcos Benítez',
    email: 'marcos.benitez@thehealthyclub.com.ar',
    password: 'healthy2026',
    role: 'driver',
    driverId: 'drv-1',
    roleLabel: 'Repartidor de Flota • Moto CB125',
    branch: 'Turno Mañana (11:00 - 15:00 hs)',
    phone: '+54 9 11 3456-7890',
    vehicle: 'moto',
    licensePlate: 'A123BCD',
    zone: 'CABA Norte (Palermo, Belgrano, Colegiales)',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-02-01',
    lastLogin: 'Hoy, 10:45 hs'
  },
  {
    id: 'user-driver-2',
    name: 'Sofía Navarro',
    email: 'sofia.navarro@thehealthyclub.com.ar',
    password: 'healthy2026',
    role: 'driver',
    driverId: 'drv-2',
    roleLabel: 'Repartidora de Flota • Utilitario Renault Kangoo',
    branch: 'Turno Mediodía (11:30 - 15:30 hs)',
    phone: '+54 9 11 6789-0123',
    vehicle: 'utilitario',
    licensePlate: 'AF452ZZ',
    zone: 'CABA Sur (Caballito, Almagro, San Telmo)',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-02-15',
    lastLogin: 'Hoy, 11:00 hs'
  },
  {
    id: 'user-driver-3',
    name: 'Matías Gómez',
    email: 'matias.gomez@thehealthyclub.com.ar',
    password: 'healthy2026',
    role: 'driver',
    driverId: 'drv-3',
    roleLabel: 'Repartidor Sustentable • Bici Cargo Eléctrica',
    branch: 'Turno Tarde (12:00 - 16:00 hs)',
    phone: '+54 9 11 2345-6789',
    vehicle: 'bici',
    licensePlate: 'ECO-09',
    zone: 'Corredor Verde (Palermo Soho / Hollywood)',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-04-01',
    lastLogin: 'Hoy, 11:20 hs'
  },
  {
    id: 'user-driver-4',
    name: 'Camila Rodríguez',
    email: 'camila.rodriguez@thehealthyclub.com.ar',
    password: 'healthy2026',
    role: 'driver',
    driverId: 'drv-4',
    roleLabel: 'Repartidora de Flota • Moto Yamaha YBR',
    branch: 'Turno Mañana (11:00 - 15:00 hs)',
    phone: '+54 9 11 8901-2345',
    vehicle: 'moto',
    licensePlate: 'A098HJK',
    zone: 'Recoleta / Retiro / Barrio Norte',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-04-20',
    lastLogin: 'Hoy, 10:15 hs'
  }
];

export const DEFAULT_ADMIN_USER = ARGENTINA_MOCK_USERS[0]; // Orelvis Rodriguez
export const DEFAULT_DRIVER_USER = ARGENTINA_MOCK_USERS[3]; // Marcos Benítez
