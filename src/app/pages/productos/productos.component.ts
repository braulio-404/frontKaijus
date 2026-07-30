import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductosService, Producto } from '../../services/productos.service';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [RouterLink, CommonModule, ConfirmModalComponent, FormsModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  searchTerm: string = '';
  showDeleteModal = false;
  itemToDelete: number | null = null;

  constructor(
    private productosService: ProductosService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef // Para forzar la detección de cambios en la tabla
  ) { }

  get isSuperAdmin(): boolean {
    return this.authService.isSuperAdmin();
  }

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productosService.getProductos().subscribe({
      next: (data) => {
        this.productos = data.map(p => ({ ...p, tempAdjustQty: 1 }));
        this.productosFiltrados = [...this.productos];
        this.cdr.detectChanges(); // Forzamos la actualización de la tabla
      },
      error: (err) => {
        console.error('Error al cargar los productos', err);
      }
    });
  }

  filtrarProductos(event: any) {
    const term = event.target.value.toLowerCase();
    this.searchTerm = term;

    if (!term) {
      this.productosFiltrados = [...this.productos];
      return;
    }

    this.productosFiltrados = this.productos.filter(prod =>
      prod.nombre.toLowerCase().includes(term) ||
      prod.categoria.toLowerCase().includes(term)
    );
  }

  getStockClass(stock: number): string {
    if (stock > 20) return 'success';
    if (stock > 5) return 'warning';
    return 'danger';
  }

  getSalesClass(ventas: number): string {
    if (ventas > 50) return 'success';
    if (ventas > 10) return 'info';
    return 'neutral';
  }

  confirmDelete(id: number) {
    this.itemToDelete = id;
    this.showDeleteModal = true;
  }

  executeDelete() {
    if (this.itemToDelete !== null) {
      this.productosService.softDeleteProducto(this.itemToDelete).subscribe(() => {
        this.getProducts(); // Refresh list to reflect soft delete
      });
    }
    this.showDeleteModal = false;
    this.itemToDelete = null;
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.itemToDelete = null;
  }

  adjustStock(producto: Producto, tipo: 'sumar' | 'restar') {
    const qty = producto.tempAdjustQty || 1;
    if (qty <= 0) {
      alert('Por favor ingrese una cantidad mayor a 0');
      return;
    }

    this.productosService.adjustStock(producto.id, qty, tipo).subscribe({
      next: (res) => {
        producto.stock = res.stock;
        producto.tempAdjustQty = 1;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al ajustar el stock', err);
        const errMsg = err?.error?.message || 'Error al ajustar el stock';
        alert(Array.isArray(errMsg) ? errMsg.join('\n') : errMsg);
      }
    });
  }
}
