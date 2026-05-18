import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistorialService, RegistroHistorial } from '../../services/historial.service';

@Component({
  selector: 'app-historial',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historial.component.html',
  styleUrl: './historial.component.css'
})
export class HistorialComponent implements OnInit {
  historial: RegistroHistorial[] = [];
  historialFiltrado: RegistroHistorial[] = [];
  searchTerm: string = '';

  constructor(private historialService: HistorialService) {}

  ngOnInit(): void {
    this.historial = this.historialService.getHistorial();
    this.historialFiltrado = [...this.historial];
  }

  filtrarHistorial(event: any): void {
    const term = event.target.value.toLowerCase();
    this.searchTerm = term;
    
    if (!term) {
      this.historialFiltrado = [...this.historial];
      return;
    }

    this.historialFiltrado = this.historial.filter(reg => 
      reg.usuario.toLowerCase().includes(term) ||
      reg.accion.toLowerCase().includes(term) ||
      reg.modulo.toLowerCase().includes(term) ||
      reg.descripcion.toLowerCase().includes(term)
    );
  }


  getBadgeClass(accion: string): string {
    switch (accion) {
      case 'Creación': return 'badge-success';
      case 'Edición': return 'badge-warning';
      case 'Eliminación': return 'badge-danger';
      default: return '';
    }
  }
}
