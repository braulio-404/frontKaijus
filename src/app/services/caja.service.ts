import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { map, catchError } from 'rxjs';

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

  private activeCaja: Caja | null = null;
  private hasActiveCajaSubject = new BehaviorSubject<boolean>(false);
  public hasActiveCaja$ = this.hasActiveCajaSubject.asObservable();

  checkActiveCaja(): Observable<boolean> {
    return this.getCajas().pipe(
      map(res => {
        if (res.ok && res.cajas && res.cajas.length > 0) {
          // Asumiendo que getCajas retorna de más reciente a más antigua
          const latestCaja = res.cajas[0];
          
          const today = new Date();
          const cajaDate = new Date(latestCaja.fecha);
          
          const isToday = cajaDate.getFullYear() === today.getFullYear() &&
                          cajaDate.getMonth() === today.getMonth() &&
                          cajaDate.getDate() === today.getDate();
                          
          // Validar que no contenga el tag de cierre en sus comentarios
          const isClosed = latestCaja.comentarios && latestCaja.comentarios.includes('[CIERRE]');
          
          const isActive = isToday && !isClosed;
          
          if (isActive) {
            this.activeCaja = latestCaja;
            this.hasActiveCajaSubject.next(true);
            return true;
          }
        }
        this.activeCaja = null;
        this.hasActiveCajaSubject.next(false);
        return false;
      }),
      catchError(() => {
        this.activeCaja = null;
        this.hasActiveCajaSubject.next(false);
        return of(false);
      })
    );
  }

  getActiveCaja(): Caja | null {
    return this.activeCaja;
  }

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
