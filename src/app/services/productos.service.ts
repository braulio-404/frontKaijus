import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  stock: number;
  precioCompra: number;
  precioVenta: number;
  descripcion: string;
  imagenBase64?: string;
  unidadesVendidas: number;
  activo: boolean;
  tempAdjustQty?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/productos`;

  constructor() { }

  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrl);
  }

  getProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/${id}`);
  }

  createProducto(data: Partial<Producto>): Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl, data);
  }

  updateProducto(id: number, data: Partial<Producto>): Observable<Producto> {
    return this.http.patch<Producto>(`${this.apiUrl}/${id}`, data);
  }

  softDeleteProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  adjustStock(id: number, cantidad: number, tipo: 'sumar' | 'restar'): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/${id}/stock`, { cantidad, tipo });
  }
}
