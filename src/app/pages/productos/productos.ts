import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="page-header">
      <div>
        <h1>Inventario de Productos</h1>
        <p class="text-muted">Gestiona el catálogo de tu inventario</p>
      </div>
      <a routerLink="/productos/new" class="btn btn-primary">+ Nuevo Producto</a>
    </div>

    <div class="glass-panel mt-4">
      <div class="table-controls">
        <div class="search-box">
          <input type="text" class="form-control" placeholder="Buscar producto por nombre o SKU...">
        </div>
        <button class="btn btn-outline">Filtrar</button>
      </div>

      <div class="table-responsive">
        <table class="modern-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Nombre del Producto</th>
              <th>Categoría</th>
              
              <th>Stock</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let prod of productos">
              <td class="sku-cell">{{ prod.sku }}</td>
              <td class="name-cell">
                <div class="product-info">
                  <div class="prod-avatar">P</div>
                  <span>{{ prod.nombre }}</span>
                </div>
              </td>
              <td>{{ prod.categoria }}</td>
              <td>
                <span class="badge" [ngClass]="getStockClass(prod.stock)">
                  {{ prod.stock }} un.
                </span>
              </td>
              <td class="price-cell">\${{ prod.precio | number:'1.2-2' }}</td>
              <td>
                <span class="status-dot" [class.active]="prod.activo"></span>
                {{ prod.activo ? 'Activo' : 'Inactivo' }}
              </td>
              <td class="actions-cell">
                <a [routerLink]="['/productos/edit', prod.id]" class="btn-icon" title="Editar">✏️</a>
                <button class="btn-icon delete" title="Eliminar">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .text-muted {
      color: rgba(248, 250, 252, 0.6);
    }

    .mt-4 { margin-top: 1.5rem; }

    .table-controls {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .search-box {
      flex: 1;
      max-width: 400px;
    }

    .table-responsive {
      overflow-x: auto;
    }

    .modern-table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0 8px;
      text-align: left;
    }

    .modern-table th {
      padding: 0 1rem 0.5rem;
      font-size: 0.85rem;
      color: rgba(248, 250, 252, 0.5);
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .modern-table td {
      padding: 1rem;
      background: rgba(0, 0, 0, 0.1);
      transition: background 0.2s ease;
    }

    .modern-table tbody tr {
      transition: transform 0.2s ease;
    }

    .modern-table tbody tr:hover td {
      background: rgba(14, 165, 233, 0.1);
    }

    .modern-table td:first-child {
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }

    .modern-table td:last-child {
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }

    .sku-cell {
      font-family: monospace;
      color: var(--color-accent2);
    }

    .product-info {
      display: flex;
      align-items: center;
      gap: 0.8rem;
    }

    .prod-avatar {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: var(--color-accent3);
      color: var(--color-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 0.9rem;
    }

    .name-cell {
      font-weight: 500;
    }

    .price-cell {
      font-weight: 600;
      color: var(--color-accent1);
    }

    .badge {
      padding: 0.25rem 0.6rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    .badge.success { background: rgba(99, 102, 241, 0.2); color: var(--color-accent3); }
    .badge.warning { background: rgba(59, 130, 246, 0.2); color: var(--color-accent1); }
    .badge.danger { background: rgba(255, 107, 107, 0.2); color: #ff8787; }

    .status-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #ff6b6b;
      margin-right: 6px;
    }

    .status-dot.active {
      background: var(--color-accent3);
    }

    .actions-cell {
      display: flex;
      gap: 0.5rem;
    }

    .btn-icon {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 1.1rem;
      padding: 0.4rem;
      border-radius: 6px;
      transition: all 0.2s;
      text-decoration: none;
    }

    .btn-icon:hover {
      background: rgba(255,255,255,0.1);
      transform: scale(1.1);
    }
  `]
})
export class Productos {
  // Datos mock para visualizar
  productos = [
    { id: 1, sku: 'PRD-001', nombre: 'Módulo de Navegación', categoria: 'Componentes', stock: 45, precio: 1250.00, activo: true },
    { id: 2, sku: 'PRD-002', nombre: 'Batería de Iones', categoria: 'Energía', stock: 8, precio: 450.50, activo: true },
    { id: 3, sku: 'PRD-003', nombre: 'Sensor Térmico', categoria: 'Sensores', stock: 120, precio: 85.00, activo: true },
    { id: 4, sku: 'PRD-004', nombre: 'Núcleo Estabilizador', categoria: 'Mecánica', stock: 2, precio: 3400.00, activo: false },
  ];

  getStockClass(stock: number): string {
    if (stock > 20) return 'success';
    if (stock > 5) return 'warning';
    return 'danger';
  }
}

