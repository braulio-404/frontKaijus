import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface RegistroHistorial {
  id: number;
  fecha: Date;
  accion: string;
  modulo: string;
  descripcion: string;
  usuario: string;
}

@Injectable({
  providedIn: 'root'
})
export class HistorialService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/historial`;

  constructor() { }

  getHistorial(): Observable<RegistroHistorial[]> {
    return this.http.get<RegistroHistorial[]>(this.apiUrl);
  }

  registrarEvento(accion: string, modulo: string, descripcion: string, usuario: string = 'Sistema'): Observable<RegistroHistorial> {
    return this.http.post<RegistroHistorial>(this.apiUrl, {
      accion,
      modulo,
      descripcion,
      usuario
    });
  }
}
