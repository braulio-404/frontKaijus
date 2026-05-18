import { Injectable } from '@angular/core';

export interface RegistroHistorial {
  id: number;
  fecha: Date;
  accion: 'Creación' | 'Edición' | 'Eliminación';
  modulo: 'Productos' | 'Categorías' | 'Usuarios';
  descripcion: string;
  usuario: string;
}

@Injectable({
  providedIn: 'root'
})
export class HistorialService {
  private mockHistorial: RegistroHistorial[] = [
    { id: 1, fecha: new Date(2026, 4, 1, 10, 30), accion: 'Creación', modulo: 'Usuarios', descripcion: 'Se registró el usuario Braulio Herrera', usuario: 'Admin' },
    { id: 2, fecha: new Date(2026, 4, 2, 14, 15), accion: 'Creación', modulo: 'Categorías', descripcion: 'Se creó la categoría Pokémon TCG', usuario: 'Braulio Herrera' },
    { id: 3, fecha: new Date(2026, 4, 5, 9, 0), accion: 'Creación', modulo: 'Productos', descripcion: 'Se registró el producto Módulo de Navegación', usuario: 'Jairo Gamboa' },
    { id: 4, fecha: new Date(2026, 4, 6, 16, 45), accion: 'Edición', modulo: 'Productos', descripcion: 'Se modificó el precio de Batería de Iones', usuario: 'Braulio Herrera' }
  ];

  constructor() { }

  getHistorial(): RegistroHistorial[] {
    // Retorna ordenado del más reciente al más antiguo
    return this.mockHistorial.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
  }

  registrarEvento(accion: 'Creación' | 'Edición' | 'Eliminación', modulo: 'Productos' | 'Categorías' | 'Usuarios', descripcion: string, usuario: string = 'Sistema'): void {
    const nuevoRegistro: RegistroHistorial = {
      id: this.mockHistorial.length + 1,
      fecha: new Date(),
      accion,
      modulo,
      descripcion,
      usuario
    };
    this.mockHistorial.unshift(nuevoRegistro); // Agrega al principio
  }
}
