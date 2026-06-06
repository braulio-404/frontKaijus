import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';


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
  private http = inject(HttpClient)
  private apiUrl = `${environment.apiUrl}/categoria`;


  constructor() { }

  getCategorias(): Observable<Categoria[]> {
    return this.http.get<{ ok: boolean, categoria: Categoria[] }>(this.apiUrl)
      .pipe(map(res => res.categoria));
  }

  getCategoria(id: number): Observable<Categoria> {
    return this.http.get<{ ok: boolean, categoria: Categoria }>(`${this.apiUrl}/${id}`)
      .pipe(map(res => res.categoria));
  }

  postCategoria(data: Partial<Categoria>): Observable<Categoria> {
    return this.http.post<Categoria>(this.apiUrl, data);
  }

  updateCategoria(id: number, data: Partial<Categoria>): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/${id}`, data);
  }
}
