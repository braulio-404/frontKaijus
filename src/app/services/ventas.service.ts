import { Injectable } from '@angular/core';

export interface VentaItem {
  productoId: number;
  sku: string;
  nombre: string;
  cantidad: number;
  precioVenta: number;
  precioCompra: number;
}

export interface Venta {
  id: number;
  fecha: Date;
  metodoPago: string;
  totalVenta: number;
  totalCosto: number;
  ganancia: number;
  items: VentaItem[];
}

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  private historialVentas: Venta[] = [
    {
      id: 1,
      fecha: new Date(2026, 4, 6, 14, 30),
      metodoPago: 'Efectivo',
      totalVenta: 15000,
      totalCosto: 10000,
      ganancia: 5000,
      items: [
        { productoId: 1, sku: 'PRD-001', nombre: 'Módulo de Navegación', cantidad: 1, precioVenta: 15000, precioCompra: 10000 }
      ]
    }
  ];

  constructor() { }

  getHistorialVentas(): Venta[] {
    return this.historialVentas.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
  }

  registrarVenta(metodoPago: string, items: VentaItem[]): void {
    let totalVenta = 0;
    let totalCosto = 0;

    items.forEach(item => {
      totalVenta += (item.precioVenta * item.cantidad);
      totalCosto += (item.precioCompra * item.cantidad);
    });

    const ganancia = totalVenta - totalCosto;

    const nuevaVenta: Venta = {
      id: this.historialVentas.length + 1,
      fecha: new Date(),
      metodoPago,
      totalVenta,
      totalCosto,
      ganancia,
      items
    };

    this.historialVentas.unshift(nuevaVenta);
  }
}
