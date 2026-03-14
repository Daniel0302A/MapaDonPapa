export type TableStatus = 'available' | 'occupied' | 'reserved';
export type TableZone = 'vip' | 'salon' | 'barra' | 'varios';

export interface Table {
  id: string;
  label: string;
  status: TableStatus;
  zone: TableZone;
  capacity?: number;
  position?: { x: number; y: number };
}
