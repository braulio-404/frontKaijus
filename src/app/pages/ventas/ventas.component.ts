import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductosService, Producto } from '../../services/productos.service';
import { VentasService, VentaItem } from '../../services/ventas.service';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';
import { CajaService } from '../../services/caja.service';
import { CategoriasService, Categoria } from '../../services/categorias.service';

interface CartItem {
  producto: Producto;
  cantidad: number;
}

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ConfirmModalComponent],
  templateUrl: './ventas.component.html',
  styleUrl: './ventas.component.css'
})
export class VentasComponent implements OnInit {
  productos: Producto[] = [];
  filteredProductos: Producto[] = [];
  categorias: Categoria[] = [];
  searchTerm = '';
  selectedCategory = '';

  cart: CartItem[] = [];
  total = 0;
  metodoPago = 'Efectivo';

  showSuccessModal = false;
  successMessage = '';
  hasActiveCaja = false;

  constructor(
    private productosService: ProductosService,
    private ventasService: VentasService,
    private cajaService: CajaService,
    private categoriasService: CategoriasService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    // Validar estado de la caja activa antes de permitir ventas
    this.cajaService.checkActiveCaja().subscribe({
      next: (hasActive) => {
        this.hasActiveCaja = hasActive;
        this.cdr.detectChanges();
      },
      error: () => {
        this.hasActiveCaja = false;
        this.cdr.detectChanges();
      }
    });

    // Only show active products with stock
    this.productosService.getProductos().subscribe({
      next: (data) => {
        this.productos = data.filter(p => p.activo && p.stock > 0);
        this.filteredProductos = [...this.productos];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading products for POS:', err);
      }
    });

    // Load active categories
    this.categoriasService.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data.filter(c => c.activa);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading categories for POS:', err);
      }
    });
  }

  filterProducts() {
    let filtered = [...this.productos];

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(p => p.nombre.toLowerCase().includes(term));
    }

    if (this.selectedCategory) {
      filtered = filtered.filter(p => p.categoria === this.selectedCategory);
    }

    this.filteredProductos = filtered;
  }

  addToCart(producto: Producto) {
    const existing = this.cart.find(item => item.producto.id === producto.id);
    if (existing) {
      if (existing.cantidad < producto.stock) {
        existing.cantidad++;
      }
    } else {
      this.cart.push({ producto, cantidad: 1 });
    }
    this.calculateTotal();
  }

  increaseQty(item: CartItem) {
    if (item.cantidad < item.producto.stock) {
      item.cantidad++;
      this.calculateTotal();
    }
  }

  decreaseQty(item: CartItem) {
    if (item.cantidad > 1) {
      item.cantidad--;
      this.calculateTotal();
    } else {
      this.removeFromCart(item);
    }
  }

  removeFromCart(item: CartItem) {
    this.cart = this.cart.filter(i => i !== item);
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.cart.reduce((sum, item) => sum + (item.producto.precioVenta * item.cantidad), 0);
  }

  checkout() {
    if (this.cart.length === 0 || !this.hasActiveCaja) return;

    const itemsVenta: VentaItem[] = this.cart.map(item => ({
      productoId: item.producto.id,
      nombre: item.producto.nombre,
      cantidad: item.cantidad,
      precioVenta: item.producto.precioVenta,
      precioCompra: item.producto.precioCompra
    }));

    const totalVenta = this.total;
    const totalCosto = this.cart.reduce((sum, item) => sum + (item.producto.precioCompra * item.cantidad), 0);

    // Guardamos el carrito local para mostrarlo en el modal antes de limpiar
    const resumen = this.cart
      .map(i => `${i.cantidad}x ${i.producto.nombre}`)
      .join(', ');

    this.ventasService.registrarVenta(this.metodoPago, itemsVenta, totalVenta, totalCosto).subscribe({
      next: () => {
        // Registrar automáticamente el monto en la caja si existe
        const activeCaja = this.cajaService.getActiveCaja();
        if (activeCaja) {
          const medio = this.metodoPago === 'Efectivo' ? 'efectivo' : 'transferencia';
          const comentarioMov = `Venta POS - ${this.metodoPago}: ${resumen}`;
          
          this.cajaService.registrarMovimiento(activeCaja.id, {
            tipoMovimiento: 'ingreso',
            medio: medio,
            monto: totalVenta,
            comentario: comentarioMov
          }).subscribe({
            next: () => {
              this.cajaService.checkActiveCaja().subscribe();
            },
            error: (err) => {
              console.error('Error al registrar movimiento de caja para la venta:', err);
            }
          });
        }

        this.successMessage = `Venta registrada con éxito.\n\nTotal cobrado: $${totalVenta.toLocaleString('es-CL')} CLP\nMétodo de pago: ${this.metodoPago}\nProductos: ${resumen}`;
        this.showSuccessModal = true;

        // Limpiar carrito y filtros
        this.cart = [];
        this.total = 0;
        this.metodoPago = 'Efectivo';
        this.searchTerm = '';
        this.selectedCategory = '';

        // Recargar productos para reflejar el nuevo stock
        this.ngOnInit();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al registrar la venta', err);
        const msg = err?.error?.message;
        alert(Array.isArray(msg) ? msg.join('\n') : (msg || 'Error al registrar la venta'));
        this.cdr.detectChanges();
      }
    });
  }

  closeSuccessModal() {
    this.showSuccessModal = false;
    this.cdr.detectChanges();
  }
}
