import { Injectable } from '@angular/core';

export interface Producto {
  id: number;
  sku: string;
  nombre: string;
  categoria: string;
  stock: number;
  precio: number;
  activo: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private mockProductos: Producto[] = [
    { id: 1, sku: '1', nombre: 'LLAMAS FANTASMALES', categoria: 'SOBRE SUELTO', stock: 45, precio: 1250.00, activo: true },
    { id: 2, sku: '2', nombre: 'CHAOS RISING', categoria: 'ETB', stock: 8, precio: 450.50, activo: true },
    { id: 3, sku: '3', nombre: 'ASCEND HERO ESPAÑOL', categoria: 'BLISTER', stock: 120, precio: 85.00, activo: true },
    { id: 4, sku: '4', nombre: 'ASCEND HERO INGLES', categoria: 'BLISTER', stock: 2, precio: 3400.00, activo: false },
    { id: 5, sku: '5', nombre: 'FORBIDDEN DROUGHT ESPAÑOL', categoria: 'BLISTER', stock: 2, precio: 3400.00, activo: false },
    { id: 6, sku: '6', nombre: 'FORBIDDEN DROUGHT INGLES', categoria: 'BLISTER', stock: 2, precio: 3400.00, activo: false },
    { id: 7, sku: '7', nombre: 'VANGUARD VOYAGE 01', categoria: 'BLISTER', stock: 2, precio: 3400.00, activo: false },
    { id: 8, sku: '8', nombre: 'VANGUARD VOYAGE 01', categoria: 'BLISTER', stock: 2, precio: 3400.00, activo: false },
  ];

  constructor() { }

  getProductos(): Producto[] {
    return this.mockProductos;
  }

  getProducto(id: number): Producto | undefined {
    return this.mockProductos.find(p => p.id === id);
  }
}
