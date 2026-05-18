import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page-header">
      <div>
        <h1>{{ isEdit ? 'Editar Producto' : 'Nuevo Producto' }}</h1>
        <p class="text-muted">{{ isEdit ? 'Modifica los detalles del producto' : 'Agrega un nuevo elemento al inventario' }}</p>
      </div>
      <a routerLink="/productos" class="btn btn-outline">Volver al Listado</a>
    </div>

    <div class="form-container glass-panel mt-4">
      <form>
        <div class="form-row">
          <div class="form-group half-width">
            <label class="form-label">Nombre del Producto</label>
            <input type="text" class="form-control" placeholder="Ej. Módulo de Navegación">
          </div>
          <div class="form-group half-width">
            <label class="form-label">SKU</label>
            <input type="text" class="form-control" placeholder="Ej. PRD-005">
          </div>
        </div>

        <div class="form-row">
          <div class="form-group half-width">
            <label class="form-label">Categoría</label>
            <select class="form-control">
              <option value="">Selecciona una categoría</option>
              <option value="componentes">Componentes</option>
              <option value="energia">Energía</option>
              <option value="sensores">Sensores</option>
              <option value="mecanica">Mecánica</option>
            </select>
          </div>
          <div class="form-group half-width">
            <label class="form-label">Precio Unitario ($)</label>
            <input type="number" class="form-control" placeholder="0.00" step="0.01">
          </div>
        </div>

        <div class="form-row">
          <div class="form-group half-width">
            <label class="form-label">Stock Inicial</label>
            <input type="number" class="form-control" placeholder="0">
          </div>
          <div class="form-group half-width checkbox-group">
            <label class="checkbox-container">
              <input type="checkbox" checked>
              <span class="checkmark"></span>
              Producto Activo
            </label>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Descripción Detallada</label>
          <textarea class="form-control" rows="4" placeholder="Ingresa detalles o especificaciones técnicas del producto..."></textarea>
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-primary">{{ isEdit ? 'Guardar Cambios' : 'Crear Producto' }}</button>
          <button type="button" routerLink="/productos" class="btn btn-outline">Cancelar</button>
        </div>
      </form>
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

    .form-container {
      max-width: 800px;
    }

    .form-row {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 0;
    }

    .half-width {
      flex: 1;
    }

    textarea.form-control {
      resize: vertical;
    }

    select.form-control {
      appearance: none;
      background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%237aa0a2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
      background-repeat: no-repeat;
      background-position: right 1rem top 50%;
      background-size: 0.65rem auto;
    }

    select.form-control option {
      background: var(--color-primary);
      color: var(--color-light);
    }

    .checkbox-group {
      display: flex;
      align-items: center;
      padding-top: 1.5rem;
    }

    .checkbox-container {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      font-size: 1rem;
      user-select: none;
      color: var(--color-light);
    }

    .checkbox-container input {
      width: 18px;
      height: 18px;
      accent-color: var(--color-accent2);
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 2.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--glass-border);
    }
  `]
})
export class ProductoForm implements OnInit {
  isEdit = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Si la URL contiene un ID, asumimos que es edición
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEdit = true;
      }
    });
  }
}

