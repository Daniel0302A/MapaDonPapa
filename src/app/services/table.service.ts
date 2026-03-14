import { Injectable, signal, computed } from '@angular/core';
import { Table, TableStatus } from '../models/table.model';

@Injectable({
  providedIn: 'root'
})
export class TableService {
  private tablesSignal = signal<Table[]>([
    // VIP tables
    { id: 'vip1', label: 'VIP 1', status: 'available', zone: 'vip' },
    { id: 'vip2', label: 'VIP 2', status: 'available', zone: 'vip' },
    { id: 'vip3', label: 'VIP 3', status: 'occupied', zone: 'vip' },
    { id: 'vip4', label: 'VIP 4', status: 'available', zone: 'vip' },
    // Salon tables
    { id: 'salon1', label: 'SALON 1', status: 'available', zone: 'salon' },
    { id: 'salon2', label: 'SALON 2', status: 'available', zone: 'salon' },
    { id: 'salon3', label: 'SALON 3', status: 'occupied', zone: 'salon' },
    { id: 'salon4', label: 'SALON 4', status: 'available', zone: 'salon' },
    { id: 'salon5', label: 'SALON 5', status: 'available', zone: 'salon' },
    { id: 'salon6', label: 'SALON 6', status: 'reserved', zone: 'salon' },
    // Barra (stools)
    { id: 'barra1', label: 'B1', status: 'available', zone: 'barra' },
    { id: 'barra2', label: 'B2', status: 'available', zone: 'barra' },
    { id: 'barra3', label: 'B3', status: 'occupied', zone: 'barra' },
    { id: 'barra4', label: 'B4', status: 'available', zone: 'barra' },
    { id: 'barra5', label: 'B5', status: 'available', zone: 'barra' },
    { id: 'barra6', label: 'B6', status: 'available', zone: 'barra' },
    { id: 'barra7', label: 'B7', status: 'available', zone: 'barra' },
    // Varios (sales points)
    { id: 'varios1', label: 'V1', status: 'available', zone: 'varios' },
    { id: 'varios2', label: 'V2', status: 'available', zone: 'varios' },
  ]);

  readonly tables = this.tablesSignal.asReadonly();

  readonly stats = computed(() => {
    const list = this.tablesSignal();
    return {
      total: list.length,
      available: list.filter(t => t.status === 'available').length,
      occupied: list.filter(t => t.status === 'occupied').length,
      reserved: list.filter(t => t.status === 'reserved').length,
    };
  });

  updateTableStatus(id: string, status: TableStatus) {
    this.tablesSignal.update(tables =>
      tables.map(t => t.id === id ? { ...t, status } : t)
    );
  }

  toggleStatus(id: string) {
    this.tablesSignal.update(tables =>
      tables.map(t => {
        if (t.id === id) {
          const nextStatus: TableStatus =
            t.status === 'available' ? 'occupied' :
              t.status === 'occupied' ? 'reserved' : 'available';
          return { ...t, status: nextStatus };
        }
        return t;
      })
    );
  }
}
