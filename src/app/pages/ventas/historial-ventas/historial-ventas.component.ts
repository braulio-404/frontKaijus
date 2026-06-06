import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VentasService, Venta } from '../../../services/ventas.service';

@Component({
  selector: 'app-historial-ventas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './historial-ventas.component.html',
  styleUrl: './historial-ventas.component.css'
})
export class HistorialVentasComponent implements OnInit {
  ventasBase: Venta[] = [];
  ventas: Venta[] = [];
  filtroFecha: string = '';

  // Resumen global
  montoTotal = 0;
  montoCosto = 0;
  montoGanancia = 0;

  // Modal de Detalle
  showModalDetalle = false;
  ventaSeleccionada: Venta | null = null;

  // Reporte de Impresión
  reporteItems: { nombre: string, cantidad: number, totalVenta: number, metodoPago: string, fecha: Date }[] = [];
  currentDate = new Date();

  constructor(
    private ventasService: VentasService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.filtroFecha = this.formatDateLocal(new Date());
    this.ventasService.getHistorialVentas().subscribe({
      next: (ventas) => {
        this.ventasBase = ventas;
        this.filtrarPorFecha();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading sales history:', err);
      }
    });
  }

  formatDateLocal(date: Date): string {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  filtrarPorFecha() {
    if (!this.filtroFecha) {
      this.ventas = [...this.ventasBase];
    } else {
      this.ventas = this.ventasBase.filter(v => {
        return this.formatDateLocal(v.fecha) === this.filtroFecha;
      });
    }
    this.calcularResumen();
    this.cdr.detectChanges();
  }

  calcularResumen() {
    this.montoTotal = this.ventas.reduce((acc, v) => acc + v.totalVenta, 0);
    this.montoCosto = this.ventas.reduce((acc, v) => acc + v.totalCosto, 0);
    this.montoGanancia = this.ventas.reduce((acc, v) => acc + v.ganancia, 0);

    // Generar reporte de items para impresión (separado por transacción)
    const itemsMap = new Map<string, { nombre: string, cantidad: number, totalVenta: number, metodoPago: string, fecha: Date }>();
    this.ventas.forEach(venta => {
      venta.items.forEach(item => {
        const key = `${venta.metodoPago}_${venta.fecha.getTime()}_${item.nombre}`;
        if (itemsMap.has(key)) {
          const existente = itemsMap.get(key)!;
          existente.cantidad += item.cantidad;
          existente.totalVenta += (item.precioVenta * item.cantidad);
        } else {
          itemsMap.set(key, {
            nombre: item.nombre,
            cantidad: item.cantidad,
            totalVenta: (item.precioVenta * item.cantidad),
            metodoPago: venta.metodoPago,
            fecha: venta.fecha
          });
        }
      });
    });
    // Ordenar de más reciente a más antiguo
    this.reporteItems = Array.from(itemsMap.values()).sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
  }

  imprimirReporte() {
    window.print();
  }

  getMetodoIcon(metodo: string): string {
    switch (metodo) {
      case 'Efectivo': return '💵';
      case 'Transferencia': return '🏦';
      case 'Tarjeta': return '💳';
      default: return '💰';
    }
  }

  verDetalle(venta: Venta) {
    this.ventaSeleccionada = venta;
    this.showModalDetalle = true;
  }

  cerrarDetalle() {
    this.showModalDetalle = false;
    this.ventaSeleccionada = null;
  }
}
