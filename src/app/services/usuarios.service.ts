import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  username: string;
  password?: string;
  estado: boolean;
  rol?: string;
}

import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/usuario`;

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<{ success: boolean, data: Usuario[] }>(this.apiUrl)
      .pipe(map(res => res.data));
  }

  getUsuario(id: number): Observable<Usuario> {
    return this.http.get<{ success: boolean, data: Usuario }>(`${this.apiUrl}/${id}`)
      .pipe(map(res => res.data));
  }

  createUsuario(data: Partial<Usuario>): Observable<Usuario> {
    return this.http.post<{ success: boolean, data: Usuario }>(this.apiUrl, data)
      .pipe(map(res => res.data));
  }

  updateUsuario(id: number, data: Partial<Usuario>): Observable<Usuario> {
    return this.http.patch<{ success: boolean, data: Usuario }>(`${this.apiUrl}/${id}`, data)
      .pipe(map(res => res.data));
  }

  softDeleteUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
