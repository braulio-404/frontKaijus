import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductosService, Producto } from '../../services/productos.service';
import { VentasService, VentaItem } from '../../services/ventas.service';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';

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
  searchTerm = '';
  
  cart: CartItem[] = [];
  total = 0;
  metodoPago = 'Efectivo';
  
  showSuccessModal = false;
  successMessage = '';

  constructor(
    private productosService: ProductosService,
    private ventasService: VentasService
  ) {}

  ngOnInit() {
    // Only show active products with stock
    this.productosService.getProductos().subscribe(data => {
      this.productos = data.filter(p => p.activo && p.stock > 0);
      this.filteredProductos = [...this.productos];
    });
  }

  filterProducts() {
    if (!this.searchTerm.trim()) {
      this.filteredProductos = [...this.productos];
      return;
    }
    const term = this.searchTerm.toLowerCase();
    this.filteredProductos = this.productos.filter(p => 
      p.nombre.toLowerCase().includes(term) || 
      p.sku.toLowerCase().includes(term)
    );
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
    if (this.cart.length === 0) return;
    
    // Preparar items para el historial
    const itemsVenta: VentaItem[] = this.cart.map(item => ({
      productoId: item.producto.id,
      sku: item.producto.sku,
      nombre: item.producto.nombre,
      cantidad: item.cantidad,
      precioVenta: item.producto.precioVenta,
      precioCompra: item.producto.precioCompra
    }));

    // Guardar en el servicio
    this.ventasService.registrarVenta(this.metodoPago, itemsVenta);
    
    // Mostrar modal
    this.successMessage = `Venta registrada con éxito.\n\nTotal cobrado: $${this.total.toLocaleString('es-CL')} CLP\nMétodo de pago: ${this.metodoPago}`;
    this.showSuccessModal = true;
    
    // Limpiar carrito
    this.cart = [];
    this.total = 0;
    this.metodoPago = 'Efectivo';
    this.searchTerm = '';
    this.filterProducts();
  }

  closeSuccessModal() {
    this.showSuccessModal = false;
  }
}
