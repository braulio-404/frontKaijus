import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Importamos FormsModule
import { ConfirmModalComponent } from "../../../shared/components/confirm-modal/confirm-modal.component";
import { CategoriasService, Categoria } from '../../../services/categorias.service'; // 1. Importamos el servicio y la interfaz de Categoría

@Component({
  selector: 'app-categoria-form',
  standalone: true,
  imports: [RouterLink, CommonModule, ConfirmModalComponent, FormsModule], // Agregamos FormsModule aquí
  templateUrl: './categoria-form.component.html',
  styleUrl: './categoria-form.component.css'
})
export class CategoriaFormComponent implements OnInit {
  isEdit = false;
  categoriaId: number | null = null; // Guardará el ID numérico si estamos editando
  showConfirmModal = false;
  
  // 2. Usamos Partial<Categoria> para que no sea obligatorio inicializar el ID autoincremental
  categoria: Partial<Categoria> = {
    nombre: '',
    descripcion: '',
    activa: true
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoriasService: CategoriasService, // 3. Inyectamos el servicio de categorías
    private cdr: ChangeDetectorRef // Inyectamos ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.isEdit = true;
        this.categoriaId = Number(id);
        this.loadCategory(this.categoriaId);
      }
    });
  }

  // Carga los datos de la categoría para rellenar los inputs del formulario
  loadCategory(id: number) {
    this.categoriasService.getCategoria(id).subscribe({
      next: (cat) => {
        this.categoria = { ...cat };
        this.cdr.detectChanges(); // Forzamos la detección de cambios para rellenar los inputs en el HTML
      },
      error: (err) => {
        console.error('Error al cargar la categoría', err);
      }
    });
  }

  createCategoria() {
    this.categoriasService.postCategoria(this.categoria).subscribe({
      // 4. Cambiamos a () ya que el objeto retornado no se utiliza y así evitamos el error de tipo implícito 'any'
      next: () => {
        this.router.navigate(['/categorias']);
      },
      error: (err) => {
        console.error('Error al crear la categoría', err);
      }
    });
  }

  saveChanges() {
    if (this.isEdit) {
      this.showConfirmModal = true;
    } else {
      this.createCategoria(); // 5. Llamamos a createCategoria si es creación
    }
  }

  executeSave() {
    this.showConfirmModal = false;
    if (this.isEdit && this.categoriaId) {
      // LLAMADA A ACTUALIZAR (PUT)
      this.categoriasService.updateCategoria(this.categoriaId, this.categoria).subscribe({
        next: () => {
          this.router.navigate(['/categorias']);
        },
        error: (err) => {
          console.error('Error al actualizar la categoría', err);
        }
      });
    } else {
      this.router.navigate(['/categorias']);
    }
  }

  cancelSave() {
    this.showConfirmModal = false;
  }
}
