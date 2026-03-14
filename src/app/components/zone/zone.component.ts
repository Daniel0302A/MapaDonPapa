import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Table } from '../../models/table.model';
import { TableComponent } from '../table/table.component';

@Component({
  selector: 'app-zone',
  standalone: true,
  imports: [CommonModule, TableComponent],
  template: `
    <div [class]="'zone ' + zoneId">
      <div class="zone-corner-label">{{ label }}</div>
      
      <div class="zone-header">
        <span class="zone-badge" [style.background]="badgeColor">
          {{ tables.length }} Mesas
        </span>
      </div>
      
      <div class="tables-grid">
        @for (table of tables; track table.id) {
          <app-table 
            [table]="table" 
            (tableClick)="tableClick.emit($event)"
          />
        }
      </div>
    </div>
  `,
  styles: [`
    .zone {
      padding: 30px 20px 20px 20px;
      position: relative;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);
      border-radius: 12px;
      margin-bottom: 10px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: inset 0 0 20px rgba(255,255,255,0.05);
    }

    .zone.vip { border-color: rgba(94, 25, 20, 0.3); }
    .zone.salon { border-color: rgba(139, 94, 60, 0.3); }
    .zone.barra { border-color: rgba(26, 18, 15, 0.2); }
    .zone.varios { border-color: rgba(26, 18, 15, 0.2); }

    .zone-corner-label {
      position: absolute;
      top: 10px;
      left: 15px;
      font-family: 'Playfair Display', serif;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.5px;
      color: var(--text-ui);
      opacity: 0.85;
    }

    .zone-header {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      margin-bottom: 20px;
    }

    .zone-badge {
      padding: 3px 10px;
      border-radius: 12px;
      font-size: 9px;
      font-weight: 600;
      color: white;
      opacity: 0.9;
    }

    .tables-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 30px;
      justify-content: center;
    }

    .vip .tables-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
      width: fit-content;
      margin: 0 auto;
    }

    .barra .tables-grid {
      gap: 25px;
      align-items: center;
    }
    
    .varios .tables-grid {
      gap: 25px;
      display: flex;
      flex-direction: row;
    }
  `]
})
export class ZoneComponent {
  @Input({ required: true }) zoneId!: string;
  @Input({ required: true }) label!: string;
  @Input({ required: true }) tables: Table[] = [];
  @Input() badgeColor: string = 'var(--gold)';
  
  @Output() tableClick = new EventEmitter<string>();
}
