import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

// ─── Interfaces públicas ──────────────────────────────────────────────────────

export interface VentaItem {
  productoId: number;
  nombre: string;
  cantidad: number;
  precioVenta: number;
  precioCompra: number;
}

export interface Venta {
  id: number;
  fecha: Date;
  items: VentaItem[];
  metodoPago: string;
  totalVenta: number;
  totalCosto: number;
  ganancia: number;
}

export interface DescontarStockPayload {
  items: VentaItem[];
  tipo: 'venta' | 'torneo';
  metodoPago: string;
  totalVenta: number;
  totalCosto: number;
}

// Forma en que el backend devuelve cada registro del historial
interface HistorialEntry {
  id: number;
  fecha: string;
  accion: string;
  modulo: string;
  descripcion: string;
  usuario: string;
}

// ─── Service ──────────────────────────────────────────────────────────────────

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/productos`;
  private historialUrl = `${environment.apiUrl}/historial`;

  constructor() { }

  /**
   * Registra una venta: descuenta stock + suma unidadesVendidas + guarda en historial
   */
  registrarVenta(metodoPago: string, items: VentaItem[], totalVenta: number, totalCosto: number): Observable<{ ok: boolean; message: string }> {
    const payload: DescontarStockPayload = {
      items,
      tipo: 'venta',
      metodoPago,
      totalVenta,
      totalCosto
    };
    return this.http.post<{ ok: boolean; message: string }>(`${this.apiUrl}/descontar`, payload);
  }

  /**
   * Descuenta stock por torneo: solo baja el stock (sin contar como venta)
   */
  descontarPorTorneo(items: VentaItem[]): Observable<{ ok: boolean; message: string }> {
    const payload: DescontarStockPayload = {
      items,
      tipo: 'torneo',
      metodoPago: 'N/A',
      totalVenta: 0,
      totalCosto: 0
    };
    return this.http.post<{ ok: boolean; message: string }>(`${this.apiUrl}/descontar`, payload);
  }

  /**
   * Obtiene el historial de ventas desde el backend y reconstruye la estructura Venta[].
   *
   * El backend guarda cada venta con una descripción con el formato:
   *   "Venta registrada | Total: $X | Costo: $Y | Ganancia: $Z | Pago: <metodo> | Items: <nombre> x<cant>, ..."
   */
  getHistorialVentas(): Observable<Venta[]> {
    return this.http.get<HistorialEntry[]>(this.historialUrl).pipe(
      map(entries =>
        entries
          .filter(e => e.accion === 'VENTA')
          .map(e => this.parseVentaEntry(e))
      )
    );
  }

  // ── Helpers privados ────────────────────────────────────────────────────────

  private parseVentaEntry(entry: HistorialEntry): Venta {
    const desc = entry.descripcion;

    // Extraer método de pago: "... | Pago: <metodo> | ..."
    const pagoMatch = desc.match(/Pago:\s*([^|]+)/);
    const metodoPago = pagoMatch ? pagoMatch[1].trim() : 'Desconocido';

    // Extraer total venta: "... | Total: $<numero> | ..."
    const totalMatch = desc.match(/Total:\s*\$?([\d.,]+)/);
    const totalVenta = totalMatch
      ? parseFloat(totalMatch[1].replace(/\./g, '').replace(',', '.'))
      : 0;

    // Extraer total costo: "... | Costo: $<numero> | ..."
    const costoMatch = desc.match(/Costo:\s*\$?([\d.,]+)/);
    const totalCosto = costoMatch
      ? parseFloat(costoMatch[1].replace(/\./g, '').replace(',', '.'))
      : 0;

    // Extraer ganancia: "... | Ganancia: $<numero> | ..."
    const gananciaMatch = desc.match(/Ganancia:\s*\$?([\d.,]+)/);
    const ganancia = gananciaMatch
      ? parseFloat(gananciaMatch[1].replace(/\./g, '').replace(',', '.'))
      : 0;
    // Extraer items: "... | Items: <nombre> x<cant>, ..."
    const itemsMatch = desc.match(/Items:\s*(.+)$/);
    const items: VentaItem[] = [];

    if (itemsMatch) {
      const partes = itemsMatch[1].split(',').map(s => s.trim());
      partes.forEach(parte => {
        // Formato: "<nombre> x<cantidad> [pv:<precio>]" o "<nombre> x<cantidad>" (retrocompatible)
        const m = parte.match(/^(.+?)\s+x(\d+)(?:\s+\[pv:(\d+)\])?$/);
        if (m) {
          const precio = m[3] ? parseFloat(m[3]) : 0;
          items.push({
            productoId: 0,
            nombre: m[1].trim(),
            cantidad: parseInt(m[2], 10),
            precioVenta: precio,
            precioCompra: 0
          });
        }
      });
    }

    return {
      id: entry.id,
      fecha: new Date(entry.fecha),
      items,
      metodoPago,
      totalVenta,
      totalCosto,
      ganancia
    };
  }
}
