import { Injectable } from '@angular/core';

export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string;
  activa: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CategoriasService {
  private mockCategorias: Categoria[] = [
    { id: 1, nombre: 'Pokémon TCG', descripcion: 'Cartas, sobres y cajas de Pokémon', activa: true },
    { id: 2, nombre: 'Funko Pop', descripcion: 'Figuras coleccionables', activa: true },
    { id: 3, nombre: 'Carpetas de Cartas', descripcion: 'Álbumes y folios para protección', activa: true },
    { id: 4, nombre: 'Accesorios', descripcion: 'Dados, monedas y fundas protectoras', activa: true }
  ];

  constructor() { }

  getCategorias(): Categoria[] {
    return this.mockCategorias.filter(c => c.activa);
  }

  getCategoria(id: number): Categoria | undefined {
    return this.mockCategorias.find(c => c.id === id);
  }

  updateCategoria(id: number, data: Partial<Categoria>): void {
    const idx = this.mockCategorias.findIndex(c => c.id === id);
    if (idx !== -1) {
      this.mockCategorias[idx] = { ...this.mockCategorias[idx], ...data };
    }
  }

  softDeleteCategoria(id: number): void {
    const idx = this.mockCategorias.findIndex(c => c.id === id);
    if (idx !== -1) {
      this.mockCategorias[idx].activa = false;
    }
  }
}
