import { Component } from '@angular/core';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  template: `
    <div class="placeholder-container glass-panel">
      <h2>Página en Construcción 🚧</h2>
      <p class="text-muted">Este módulo del sistema está siendo migrado o no está disponible en este momento.</p>
    </div>
  `,
  styles: [`
    .placeholder-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 60vh;
      text-align: center;
      margin-top: 2rem;
    }
    .text-muted {
      color: rgba(248, 250, 252, 0.6);
      margin-top: 1rem;
    }
  `]
})
export class Placeholder {}

