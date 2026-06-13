import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface Caja {
  id: number;
  fecha: string;
  usuario: string;
  montoEfectivo: number;
  montoTransferencia: number;
  comentarios: string;
}

export interface CreateCajaDto {
  usuario: string;
  montoEfectivo: number;
  montoTransferencia: number;
  comentarios?: string;
}

export interface UpdateCajaBalanceDto {
  tipoMovimiento: 'ingreso' | 'egreso';
  medio: 'efectivo' | 'transferencia';
  monto: number;
  comentario: string;
}

@Injectable({
  providedIn: 'root'
})
export class CajaService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/caja`;

  getCajas(): Observable<{ ok: boolean; cajas: Caja[] }> {
    return this.http.get<{ ok: boolean; cajas: Caja[] }>(this.apiUrl);
  }

  getCaja(id: number): Observable<{ ok: boolean; caja: Caja }> {
    return this.http.get<{ ok: boolean; caja: Caja }>(`${this.apiUrl}/${id}`);
  }

  crearCaja(data: CreateCajaDto): Observable<{ ok: boolean; message: string; caja: Caja }> {
    return this.http.post<{ ok: boolean; message: string; caja: Caja }>(this.apiUrl, data);
  }

  registrarMovimiento(id: number, data: UpdateCajaBalanceDto): Observable<{ ok: boolean; message: string; caja: Caja }> {
    return this.http.put<{ ok: boolean; message: string; caja: Caja }>(`${this.apiUrl}/${id}/movimiento`, data);
  }
}
