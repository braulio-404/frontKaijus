import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ConfirmModalComponent } from '../../../shared/components/confirm-modal/confirm-modal.component';
import { UsuariosService, Usuario } from '../../../services/usuarios.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [RouterLink, CommonModule, ConfirmModalComponent, FormsModule],
  templateUrl: './usuario-form.component.html',
  styleUrl: './usuario-form.component.css'
})
export class UsuarioFormComponent implements OnInit {
  isEdit = false;
  showConfirmModal = false;
  userId: number | null = null;

  user: Partial<Usuario> = {
    nombre: '',
    apellido: '',
    telefono: '',
    email: '',
    username: '',
    password: '',
    estado: true
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private usuariosService: UsuariosService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.isEdit = true;
        this.userId = Number(id);
        this.loadUser(this.userId);
      }
    });
  }

  loadUser(id: number) {
    this.usuariosService.getUsuario(id).subscribe(data => {
      this.user = {
        ...data,
        password: '' // Contraseña vacía por defecto al editar
      };
      this.cdr.detectChanges(); // Forzar detección de cambios al cargar los datos del usuario a editar
    });
  }

  saveChanges() {
    if (this.isEdit) {
      this.showConfirmModal = true;
    } else {
      this.executeSave();
    }
  }

  executeSave() {
    this.showConfirmModal = false;
    
    // Omitir la propiedad 'id' del payload para evitar errores de validación en NestJS (ej. "property id should not exist")
    const { id, ...payload } = this.user;

    if (this.isEdit && this.userId) {
      if (!payload.password) {
        delete payload.password; // No sobrescribir la contraseña si está vacía al editar
      }
      this.usuariosService.updateUsuario(this.userId, payload).subscribe(() => {
        this.router.navigate(['/usuarios']);
      });
    } else {
      this.usuariosService.createUsuario(payload).subscribe(() => {
        this.router.navigate(['/usuarios']);
      });
    }
  }

  cancelSave() {
    this.showConfirmModal = false;
  }
}
