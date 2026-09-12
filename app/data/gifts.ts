export type GiftCategory = 'Electrónica' | 'Hogar' | 'Deportivo' | 'Accesorios' | 'Bienestar';

export interface GiftItem {
  id: string;
  name: string;
  category: GiftCategory;
  icon: string;
  sku: string;
  stock: number;
  minStock: number;
  pointsCost: number;
  unitCost: number;
  status: 'activo' | 'inactivo';
}

export const giftCategories: GiftCategory[] = ['Electrónica', 'Hogar', 'Deportivo', 'Accesorios', 'Bienestar'];

export const initialGifts: GiftItem[] = [
  { id: 'g1',  name: 'Audífonos Bluetooth',    category: 'Electrónica', icon: '🎧', sku: 'REG-001', stock: 18, minStock: 10, pointsCost: 4500,  unitCost: 180, status: 'activo' },
  { id: 'g2',  name: 'Parlante Portátil',       category: 'Electrónica', icon: '🔊', sku: 'REG-002', stock: 6,  minStock: 8,  pointsCost: 6000,  unitCost: 250, status: 'activo' },
  { id: 'g3',  name: 'Smartwatch Fitness',      category: 'Electrónica', icon: '⌚', sku: 'REG-003', stock: 3,  minStock: 5,  pointsCost: 12000, unitCost: 450, status: 'activo' },
  { id: 'g4',  name: 'Termo Acero Inoxidable',  category: 'Hogar',       icon: '🧃', sku: 'REG-004', stock: 45, minStock: 15, pointsCost: 1200,  unitCost: 65,  status: 'activo' },
  { id: 'g5',  name: 'Set de Cocina',           category: 'Hogar',       icon: '🍳', sku: 'REG-005', stock: 0,  minStock: 5,  pointsCost: 8000,  unitCost: 320, status: 'activo' },
  { id: 'g6',  name: 'Mochila Ejecutiva',       category: 'Accesorios',  icon: '🎒', sku: 'REG-006', stock: 22, minStock: 10, pointsCost: 5000,  unitCost: 210, status: 'activo' },
  { id: 'g7',  name: 'Balón de Fútbol',         category: 'Deportivo',   icon: '⚽', sku: 'REG-007', stock: 14, minStock: 6,  pointsCost: 1800,  unitCost: 90,  status: 'activo' },
  { id: 'g8',  name: 'Set Yoga Mat + Bloques',  category: 'Deportivo',   icon: '🧘', sku: 'REG-008', stock: 4,  minStock: 6,  pointsCost: 2500,  unitCost: 110, status: 'activo' },
  { id: 'g9',  name: 'Kit de Bienestar Spa',    category: 'Bienestar',   icon: '🧴', sku: 'REG-009', stock: 9,  minStock: 8,  pointsCost: 3000,  unitCost: 140, status: 'activo' },
  { id: 'g10', name: 'Bicicleta Urbana',        category: 'Deportivo',   icon: '🚲', sku: 'REG-010', stock: 2,  minStock: 3,  pointsCost: 25000, unitCost: 950, status: 'inactivo' },
];

export interface GiftMovement {
  id: string;
  giftId: string;
  type: 'entrada' | 'salida';
  qty: number;
  reason: string;
  date: string;
  time: string;
}

export const initialGiftMovements: GiftMovement[] = [
  { id: 'm1', giftId: 'g1', type: 'salida',  qty: 2,  reason: 'Canje cliente premium',  date: '26 Abr', time: '11:05' },
  { id: 'm2', giftId: 'g4', type: 'entrada', qty: 20, reason: 'Reposición proveedor',   date: '25 Abr', time: '09:40' },
  { id: 'm3', giftId: 'g3', type: 'salida',  qty: 1,  reason: 'Canje cliente premium',  date: '24 Abr', time: '15:20' },
  { id: 'm4', giftId: 'g5', type: 'salida',  qty: 3,  reason: 'Campaña de fidelización', date: '23 Abr', time: '10:00' },
];
