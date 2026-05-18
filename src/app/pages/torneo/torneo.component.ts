import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductosService, Producto } from '../../services/productos.service';
import { VentasService, VentaItem } from '../../services/ventas.service';

@Component({
  selector: 'app-torneo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './torneo.component.html',
  styleUrl: './torneo.component.css',
})
export class TorneoComponent implements OnInit {
  cantidadJugadores: number = 0;
  costoEntrada: number = 0;

  productosDisponibles: Producto[] = [];

  // Premios seleccionados (lista dinámica)
  lugaresPremiados: { posicion: number, premios: { premioId: number | null, cantidad: number }[] }[] = [
    { posicion: 1, premios: [{ premioId: null, cantidad: 1 }] },
    { posicion: 2, premios: [{ premioId: null, cantidad: 1 }] }
  ];

  showSuccessAlert = false;

  constructor(
    private productosService: ProductosService,
    private ventasService: VentasService
  ) {}

  ngOnInit() {
    this.productosService.getProductos().subscribe(data => {
      this.productosDisponibles = data;
    });
  }

  get pozoTotal(): number {
    return this.cantidadJugadores * this.costoEntrada;
  }

  get premiosDisponibles(): Producto[] {
    // Muestra todos los productos cuyo precio de venta sea <= pozo total, con stock
    return this.productosDisponibles.filter(
      p => p.precioVenta <= this.pozoTotal && p.stock > 0
    );
  }

  get montoAsignado(): number {
    let total = 0;
    this.lugaresPremiados.forEach(lugar => {
      lugar.premios.forEach(premio => {
        if (premio.premioId !== null && premio.cantidad > 0) {
          const prod = this.productosDisponibles.find(p => p.id === Number(premio.premioId));
          if (prod) {
            total += (prod.precioVenta * premio.cantidad);
          }
        }
      });
    });
    return total;
  }

  get pozoRestante(): number {
    return this.pozoTotal - this.montoAsignado;
  }

  get isFormValid(): boolean {
    // Todos los lugares deben tener al menos 1 premio, con ID válido y cantidad > 0
    let todosAsignados = true;
    for (const lugar of this.lugaresPremiados) {
      if (lugar.premios.length === 0) {
        todosAsignados = false;
        break;
      }
      for (const premio of lugar.premios) {
        if (premio.premioId === null || premio.cantidad <= 0) {
          todosAsignados = false;
          break;
        }
      }
    }
    return this.pozoTotal > 0 && this.pozoRestante >= 0 && todosAsignados && this.lugaresPremiados.length > 0;
  }

  agregarLugar() {
    const nextPos = this.lugaresPremiados.length + 1;
    this.lugaresPremiados.push({ posicion: nextPos, premios: [{ premioId: null, cantidad: 1 }] });
  }

  eliminarLugar(index: number) {
    this.lugaresPremiados.splice(index, 1);
    // Reindexar posiciones
    this.lugaresPremiados.forEach((lugar, idx) => {
      lugar.posicion = idx + 1;
    });
  }

  agregarPremioAlLugar(lugarIndex: number) {
    this.lugaresPremiados[lugarIndex].premios.push({ premioId: null, cantidad: 1 });
  }

  eliminarPremioDelLugar(lugarIndex: number, premioIndex: number) {
    this.lugaresPremiados[lugarIndex].premios.splice(premioIndex, 1);
  }

  registrarPremios() {
    if (!this.isFormValid) return;

    const itemsParaVenta: VentaItem[] = [];

    this.lugaresPremiados.forEach(lugar => {
      lugar.premios.forEach(premio => {
        if (premio.premioId !== null && premio.cantidad > 0) {
          const prod = this.productosDisponibles.find(p => p.id === Number(premio.premioId));
          if (prod) {
            // Descontar stock local (mock) en base a cantidad
            this.productosService.updateProducto(prod.id, {
              stock: prod.stock - premio.cantidad,
              unidadesVendidas: prod.unidadesVendidas + premio.cantidad
            }).subscribe();

            // Buscar si ya está en la lista para agrupar cantidad final
            const existente = itemsParaVenta.find(i => i.productoId === prod.id);
            if (existente) {
              existente.cantidad += premio.cantidad;
            } else {
              itemsParaVenta.push({
                productoId: prod.id,
                sku: prod.sku,
                nombre: prod.nombre,
                cantidad: premio.cantidad,
                precioVenta: prod.precioVenta,
                precioCompra: prod.precioCompra
              });
            }
          }
        }
      });
    });

    if (itemsParaVenta.length > 0) {
      this.ventasService.registrarVenta('Premio Torneo', itemsParaVenta);
      
      // Mostrar alerta de éxito y resetear
      this.showSuccessAlert = true;
      setTimeout(() => this.showSuccessAlert = false, 3000);
      
      this.cantidadJugadores = 0;
      this.costoEntrada = 0;
      this.lugaresPremiados = [
        { posicion: 1, premios: [{ premioId: null, cantidad: 1 }] },
        { posicion: 2, premios: [{ premioId: null, cantidad: 1 }] }
      ];
      // Actualizar listado local de productos
      this.productosService.getProductos().subscribe(data => {
        this.productosDisponibles = data;
      });
    }
  }
}
