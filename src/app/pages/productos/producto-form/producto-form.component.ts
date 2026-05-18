import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CategoriasService, Categoria } from '../../../services/categorias.service';
import { ConfirmModalComponent } from '../../../shared/components/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [RouterLink, CommonModule, ConfirmModalComponent],
  templateUrl: './producto-form.component.html',
  styleUrl: './producto-form.component.css'
})
export class ProductoFormComponent implements OnInit {
  isEdit = false;
  categorias: Categoria[] = [];
  showConfirmModal = false;
  imagenBase64: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoriasService: CategoriasService
  ) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagenBase64 = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  ngOnInit() {
    this.categorias = this.categoriasService.getCategorias();
    
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEdit = true;
      }
    });
  }

  saveChanges() {
    if (this.isEdit) {
      this.showConfirmModal = true;
    } else {
      // Si es creación, podemos guardarlo directamente o también mostrar modal
      this.executeSave();
    }
  }

  executeSave() {
    this.showConfirmModal = false;
    // Aquí iría la lógica para guardar en el backend/servicio
    this.router.navigate(['/productos']);
  }

  cancelSave() {
    this.showConfirmModal = false;
  }
}
