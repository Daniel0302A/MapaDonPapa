import { Component } from '@angular/core';
import { FloorPlanComponent } from './components/floor-plan/floor-plan.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FloorPlanComponent],
  template: `<app-floor-plan />`,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100vh;
      overflow-y: auto;
    }
  `]
})
export class App {}
