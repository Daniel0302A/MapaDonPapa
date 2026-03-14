import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableService } from '../../services/table.service';

@Component({
  selector: 'app-stats-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stats-bar-wrapper">
      <div class="stats-bar">
        <div class="stats-group">
          <!-- Main stats -->
          <div class="stat">
            <span class="stat-val">{{ stats().total }}</span>
            <span class="stat-key dm-sans">Total</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-val" style="color: var(--disponible)">{{ stats().available }}</span>
            <span class="stat-key dm-sans">Disponibles</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-val" style="color: var(--ocupada)">{{ stats().occupied }}</span>
            <span class="stat-key dm-sans">Ocupadas</span>
          </div>
        </div>

        <div class="zone-chips">
          <div class="zone-chip" style="background: rgba(94, 25, 20, 0.8)">
            VIP
          </div>
          <div class="zone-chip" style="background: rgba(139, 94, 60, 0.8)">
            Salón
          </div>
          <div class="zone-chip" style="background: rgba(26, 18, 15, 0.8)">
            Barra
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .stats-bar-wrapper {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      padding: 16px 24px;
      z-index: 100;
      display: flex;
      justify-content: center;
      pointer-events: none; /* Let clicks pass through empty spaces */
    }

    .stats-bar {
      pointer-events: auto; /* Re-enable clicks on the bar itself */
      width: 100%;
      max-width: 1280px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 24px;
      background: rgba(26, 18, 15, 0.95); /* #1A120F dark base */
      border: 1px solid var(--gold-dim);
      border-radius: 12px;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
    }

    .stats-group {
      display: flex;
      gap: 32px;
      align-items: center;
    }

    .stat {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .stat-val {
      font-size: 20px;
      font-weight: 600;
      color: var(--gold);
    }

    .stat-key {
      font-size: 10px;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: rgba(231, 212, 160, 0.6);
    }

    .stat-divider {
      width: 1px;
      height: 30px;
      background: rgba(184, 134, 11, 0.2);
    }

    .zone-chips {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .zone-chip {
      padding: 6px 14px;
      border-radius: 16px;
      font-size: 10px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.9);
      letter-spacing: 1px;
      text-transform: uppercase;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .dm-sans {
      font-family: 'DM Sans', sans-serif;
    }
  `]
})
export class StatsBarComponent {
  private tableService = inject(TableService);
  stats = this.tableService.stats;
}
