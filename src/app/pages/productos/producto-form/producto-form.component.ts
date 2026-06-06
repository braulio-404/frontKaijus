import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 1. Importamos FormsModule para usar [(ngModel)]
import { CategoriasService, Categoria } from '../../../services/categorias.service';
import { ProductosService, Producto } from '../../../services/productos.service'; // 2. Importamos el servicio de productos global
import { ConfirmModalComponent } from '../../../shared/components/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [RouterLink, CommonModule, ConfirmModalComponent, FormsModule], // 3. Agregamos FormsModule aquí
  templateUrl: './producto-form.component.html',
  styleUrl: './producto-form.component.css'
})
export class ProductoFormComponent implements OnInit {
  isEdit = false;
  productId: number | null = null; // Guardará el ID numérico si estamos editando
  categorias: Categoria[] = [];
  showConfirmModal = false;
  imagenBase64: string | null = null;

  // 4. Creamos un objeto modelo con la estructura que espera la API
  producto: Partial<Producto> = {
    nombre: '',
    categoria: '',
    stock: 0,
    precioCompra: 0,
    precioVenta: 0,
    descripcion: '',
    activo: true
  };

  // 5. Variable para vincular con el select del formulario (ID de categoría)
  categoriaIdSeleccionada: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoriasService: CategoriasService,
    private productosService: ProductosService,
    private cdr: ChangeDetectorRef // Para forzar actualización de la vista
  ) { }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagenBase64 = e.target.result;
        this.producto.imagenBase64 = this.imagenBase64 || undefined;
      };
      reader.readAsDataURL(file);
    }
  }

  ngOnInit() {
    // Primero obtenemos el ID de la URL
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.isEdit = true;
        this.productId = Number(id);
      }
      // Cargamos las categorías y DENTRO del callback cargamos el producto
      // para evitar el race condition (categorías vacías al hacer el match)
      this.cargarCategorias();
    });
  }


  cargarCategorias() {
    this.categoriasService.getCategorias().subscribe({
      next: (categorias) => {
        this.categorias = categorias;
        this.cdr.detectChanges(); // Actualizamos el select de categorías
        // Si es modo edición, cargamos el producto AHORA que tenemos las categorías
        if (this.isEdit && this.productId) {
          this.loadProduct(this.productId);
        }
      },
      error: (err) => {
        console.error('Error al cargar las categorías', err);
      }
    });
  }


  // Si es edición, cargamos el producto desde el backend
  loadProduct(id: number) {
    this.productosService.getProducto(id).subscribe({
      next: (prod) => {
        this.producto = { ...prod };
        this.imagenBase64 = prod.imagenBase64 || null;

        // Ahora las categorías ya están cargadas: encontramos la ID por nombre
        const cat = this.categorias.find(c => c.nombre === prod.categoria);
        if (cat) {
          this.categoriaIdSeleccionada = cat.id;
        }
        this.cdr.detectChanges(); // Forzamos que el form muestre los valores cargados
      },
      error: (err) => {
        console.error('Error al cargar el producto', err);
      }
    });
  }

  // 8. Se gatilla al hacer submit / guardar cambios
  saveChanges() {
    if (this.isEdit) {
      this.showConfirmModal = true;
    } else {
      this.executeSave();
    }
  }

  // 9. Ejecuta la petición HTTP POST o PATCH al backend
  executeSave() {
    this.showConfirmModal = false;

    // Buscamos el objeto de la categoría localmente usando el select para obtener su ID y nombre
    const catObj = this.categorias.find(c => c.id === Number(this.categoriaIdSeleccionada));

    // Estructuramos el payload mandando 'categoriaId' que es lo que espera el DTO de NestJS
    const payload: any = {
      ...this.producto,
      categoriaId: catObj ? catObj.id : null,
      categoria: catObj ? catObj.nombre : ''
    };

    if (this.isEdit && this.productId) {
      // EDITAR PRODUCTO (PATCH)
      this.productosService.updateProducto(this.productId, payload).subscribe({
        next: () => {
          this.router.navigate(['/productos']);
        },
        error: (err) => {
          console.error('Error al actualizar el producto', err);
        }
      });
    } else {
      // CREAR PRODUCTO (POST)
      this.productosService.createProducto(payload).subscribe({
        next: () => {
          this.router.navigate(['/productos']);
        },
        error: (err) => {
          console.error('Error al crear el producto', err);
        }
      });
    }
  }

  cancelSave() {
    this.showConfirmModal = false;
  }
}
