import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableService } from '../../services/table.service';
import { ZoneComponent } from '../zone/zone.component';
import { StatsBarComponent } from '../stats-bar/stats-bar.component';

@Component({
  selector: 'app-floor-plan',
  standalone: true,
  imports: [CommonModule, ZoneComponent, StatsBarComponent],
  template: `
    <div class="floor-plan-container">
      <header class="topbar">
        <div class="topbar-brand">
          <h1>Don Papa</h1>
          <span>Licores — Plano de Mesas</span>
        </div>
      </header>

      <div class="floor-wrap">
        <div class="floor">
          <div class="layout-grid">
            <div class="top-row">
              <app-zone 
                zoneId="vip" 
                label="Zona VIP" 
                [tables]="vipTables()" 
                (tableClick)="onTableClick($event)"
              />
              
              <div class="entrada-espacio">
                <span class="ref-label highlight">Acceso Principal / Entrada</span>
              </div>

              <app-zone 
                zoneId="salon" 
                label="Salón Social" 
                [tables]="salonTables()" 
                (tableClick)="onTableClick($event)"
              />
            </div>

            <div class="bottom-row">
              <div class="barra-ref-container">
                <div class="barra-layout">
                  <app-zone 
                    zoneId="barra" 
                    label="Barra" 
                    [tables]="barraTables()" 
                    (tableClick)="onTableClick($event)"
                  />
                  <app-zone 
                    zoneId="varios" 
                    label="Varios" 
                    [tables]="variosTables()" 
                    (tableClick)="onTableClick($event)"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <app-stats-bar />
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .floor-plan-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    .topbar-brand h1 {
      font-size: 32px;
      color: var(--gold);
      margin: 0;
      text-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .topbar-brand span {
      font-family: 'DM Sans', sans-serif;
      font-size: 11px;
      color: var(--text-ui);
      text-transform: uppercase;
      letter-spacing: 3px;
      opacity: 0.6;
      margin-left: 10px;
    }

    .floor-wrap {
      border: 1px solid rgba(139, 94, 60, 0.3);
      border-radius: 16px;
      background-color: var(--bp-bg);
      background-image: 
        linear-gradient(var(--grid-line) 1px, transparent 1px),
        linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
      background-size: 20px 20px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4), 0 8px 16px rgba(0, 0, 0, 0.2);
      position: relative;
      overflow: hidden;
    }

    .floor {
      padding: 40px;
      position: relative;
      min-height: 600px;
    }

    /* Reference Lines & Labels */
    .ref-label {
      font-family: 'DM Sans', sans-serif;
      font-size: 9px;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: rgba(139, 94, 60, 0.6);
    }

    .ref-label.highlight { color: var(--gold); font-weight: 600; }
    .ref-label.strong { color: var(--text-ui); font-weight: 600; }

    .reference-line {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .reference-line::before, .reference-line::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--grid-line);
      border-bottom: 1px solid rgba(139, 94, 60, 0.1);
    }

    .top-wall { margin-bottom: 20px; }
    .full-width { margin-bottom: 20px; }

    /* Layout Grid */
    .layout-grid {
      display: flex;
      flex-direction: column;
      gap: 50px;
    }

    .top-row {
      display: flex;
      justify-content: space-between;
      align-items: stretch;
      gap: 20px;
    }

    .muros-ref {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 20px;
      padding: 0 20px;
    }

    .ref-line-vertical {
      width: 1px;
      flex: 1;
      background: rgba(139, 94, 60, 0.1);
    }

    .entrada-espacio {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding-top: 30px;
    }

    .ref-label.highlight {
      font-size: 10px;
      letter-spacing: 2px;
      color: rgba(184, 134, 11, 0.8);
      white-space: nowrap;
    }

    .ref-line-dashed {
      height: 1px;
      flex: 1;
      border-top: 1px dashed rgba(184, 134, 11, 0.4);
    }

    /* Barra Layout */
    .barra-layout {
      display: flex;
      justify-content: center;
      align-items: flex-end;
      gap: 40px; /* Space between barra and varios */
    }
  `]
})
export class FloorPlanComponent {
  private tableService = inject(TableService);

  vipTables = computed(() => this.tableService.tables().filter(t => t.zone === 'vip'));
  salonTables = computed(() => this.tableService.tables().filter(t => t.zone === 'salon'));
  barraTables = computed(() => this.tableService.tables().filter(t => t.zone === 'barra'));
  variosTables = computed(() => this.tableService.tables().filter(t => t.zone === 'varios'));

  onTableClick(id: string) {
    this.tableService.toggleStatus(id);
  }
}
