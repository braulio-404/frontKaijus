import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="page-header">
      <div>
        <h1>Dashboard</h1>
        <p class="text-muted">Resumen del estado del inventario</p>
      </div>
      <button class="btn btn-primary">+ Nuevo Reporte</button>
    </div>

    <div class="stats-grid">
      <div class="stat-card glass-panel">
        <div class="stat-icon" style="background: rgba(59, 130, 246, 0.2); color: var(--color-accent1);">
          📦
        </div>
        <div class="stat-info">
          <h3>Total Productos</h3>
          <p class="value">1,248</p>
          <span class="trend positive">↑ 12% este mes</span>
        </div>
      </div>

      <div class="stat-card glass-panel">
        <div class="stat-icon" style="background: rgba(14, 165, 233, 0.2); color: var(--color-accent2);">
          🔄
        </div>
        <div class="stat-info">
          <h3>Movimientos</h3>
          <p class="value">342</p>
          <span class="trend neutral">→ Estable</span>
        </div>
      </div>

      <div class="stat-card glass-panel">
        <div class="stat-icon" style="background: rgba(99, 102, 241, 0.2); color: var(--color-accent3);">
          ⚠️
        </div>
        <div class="stat-info">
          <h3>Bajo Stock</h3>
          <p class="value">18</p>
          <span class="trend negative">↓ Requiere atención</span>
        </div>
      </div>
    </div>

    <div class="dashboard-content mt-4">
      <div class="recent-activity glass-panel">
        <h2>Actividad Reciente</h2>
        <div class="activity-list">
          <div class="activity-item">
            <div class="dot" style="background: var(--color-accent2)"></div>
            <div class="activity-details">
              <p>Entrada de stock: <strong>Kaiju G-01</strong></p>
              <span class="time">Hace 2 horas</span>
            </div>
          </div>
          <div class="activity-item">
            <div class="dot" style="background: var(--color-accent1)"></div>
            <div class="activity-details">
              <p>Actualización de precio: <strong>Armadura MK4</strong></p>
              <span class="time">Hace 5 horas</span>
            </div>
          </div>
          <div class="activity-item">
            <div class="dot" style="background: var(--color-accent3)"></div>
            <div class="activity-details">
              <p>Alerta de bajo stock: <strong>Módulo de contención</strong></p>
              <span class="time">Hace 1 día</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .text-muted {
      color: rgba(248, 250, 252, 0.6);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .stat-card {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      padding: 1.5rem;
      transition: transform var(--transition-normal);
    }

    .stat-card:hover {
      transform: translateY(-5px);
    }

    .stat-icon {
      width: 60px;
      height: 60px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.8rem;
    }

    .stat-info h3 {
      font-size: 0.9rem;
      color: rgba(248, 250, 252, 0.7);
      margin-bottom: 0.2rem;
    }

    .stat-info .value {
      font-size: 2rem;
      font-weight: 700;
      color: var(--color-light);
      line-height: 1;
      margin-bottom: 0.5rem;
    }

    .trend {
      font-size: 0.8rem;
      font-weight: 500;
    }
    
    .trend.positive { color: var(--color-accent1); }
    .trend.neutral { color: var(--color-accent2); }
    .trend.negative { color: #ff6b6b; }

    .mt-4 {
      margin-top: 2rem;
    }

    .recent-activity h2 {
      font-size: 1.25rem;
      margin-bottom: 1.5rem;
    }

    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
    }

    .activity-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }

    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      margin-top: 5px;
    }

    .activity-details p {
      margin: 0 0 0.2rem 0;
      font-size: 0.95rem;
    }

    .activity-details strong {
      color: var(--color-light);
    }

    .activity-details .time {
      font-size: 0.8rem;
      color: rgba(248, 250, 252, 0.5);
    }
  `]
})
export class Dashboard {}

