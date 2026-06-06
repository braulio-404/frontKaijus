import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos.service';
import { HistorialService, RegistroHistorial } from '../../services/historial.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  totalProductos = 0;
  totalMovimientos = 0;
  bajoStockCount = 0;
  actividadesRecientes: RegistroHistorial[] = [];

  constructor(
    private productosService: ProductosService,
    private historialService: HistorialService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    forkJoin({
      productos: this.productosService.getProductos(),
      historial: this.historialService.getHistorial()
    }).subscribe({
      next: ({ productos, historial }) => {
        this.totalProductos = productos.length;
        this.totalMovimientos = historial.length;
        this.bajoStockCount = productos.filter(p => p.activo && p.stock <= 5).length;
        
        // Mostrar hasta 5 movimientos recientes
        this.actividadesRecientes = historial.slice(0, 5).map(item => ({
          ...item,
          fecha: new Date(item.fecha)
        }));
        
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading dashboard data:', err);
      }
    });
  }

  getDotColor(accion: string): string {
    const act = (accion || '').toUpperCase();
    if (act.includes('CREAC') || act.includes('VENTA')) {
      return 'var(--color-accent2)'; // Verde/Celeste
    }
    if (act.includes('EDIT') || act.includes('TORNEO')) {
      return 'var(--color-accent1)'; // Azul/Violeta
    }
    if (act.includes('ELIMIN')) {
      return 'var(--color-accent3)'; // Rojo/Amarillo
    }
    return 'var(--color-accent1)';
  }
}
