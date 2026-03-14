import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Table } from '../../models/table.model';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      [class]="'table-container ' + table.status" 
      (click)="tableClick.emit(table.id)"
    >
      <div class="table-surface" [ngClass]="table.zone">
        <span class="table-label">{{ table.label }}</span>
      </div>
      <div class="tooltip">
        {{ table.label }}
        <span *ngIf="table.capacity"> - {{ table.capacity }} Personas</span> 
        <br>
        <span class="tooltip-status">{{ table.status | titlecase }}</span>
      </div>
    </div>
  `,
  styles: [`
    .table-container {
      position: relative;
      cursor: pointer;
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .table-container:hover {
      transform: scale(1.05) translateY(-4px);
      z-index: 10;
    }

    /* Glow effects on hover per status */
    .table-container.available:hover { filter: drop-shadow(0 0 8px var(--disponible)); }
    .table-container.occupied:hover { filter: drop-shadow(0 0 8px var(--ocupada)); }
    .table-container.reserved:hover { filter: drop-shadow(0 0 8px var(--reservada)); }

    /* Base surface style */
    .table-surface {
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1.5px solid var(--gold-dim);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.08); /* Soft shadow */
      transition: background-color 0.3s ease, box-shadow 0.3s ease;
      background-color: var(--table-wood); /* Fallback */
    }

    .table-container:hover .table-surface {
       box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18), 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    /* Shapes per zone */
    .table-surface.vip {
      width: 70px;
      height: 70px;
      border-radius: 50%;
    }

    .table-surface.salon {
      width: 80px;
      height: 80px;
      border-radius: 8px;
    }

    .table-surface.barra {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border-width: 2.5px;
    }

    .table-surface.varios {
      width: 75px;
      height: 75px;
      border-radius: 8px;
    }

    .table-surface.barra {
      width: 65px;
      height: 65px;
      border-radius: 50%;
      border-width: 3px;
    }

    /* State Colors based on CSS variables */
    .available .table-surface { background-color: var(--disponible); }
    .occupied .table-surface { background-color: var(--ocupada); }
    .reserved .table-surface { background-color: var(--reservada); }

    /* Centered Text */
    .table-label {
      font-family: 'DM Sans', sans-serif;
      font-size: 11px;
      font-weight: 700;
      color: rgba(255, 255, 255, 0.95);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      text-align: center;
      pointer-events: none;
    }

    .barra .table-label, .varios .table-label {
      font-size: 13px;
    }

    /* Tooltip */
    .tooltip {
      position: absolute;
      bottom: calc(100% + 10px);
      left: 50%;
      transform: translateX(-50%) scale(0.85);
      background: rgba(15, 25, 35, 0.95);
      border: 1px solid rgba(184, 134, 11, 0.3);
      color: white;
      font-size: 9px;
      padding: 4px 10px;
      border-radius: 4px;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s, transform 0.2s;
    }

    .table-container:hover .tooltip {
      opacity: 1;
      transform: translateX(-50%) scale(1);
    }
  `]
})
export class TableComponent {
  @Input({ required: true }) table!: Table;
  @Output() tableClick = new EventEmitter<string>();
}
