import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ConfirmModalComponent } from '../../../shared/components/confirm-modal/confirm-modal.component';
import { UsuariosService, Usuario } from '../../../services/usuarios.service';
import { AuthService } from '../../../services/auth.service';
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
    estado: true,
    rol: 'ventas'
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private usuariosService: UsuariosService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    if (!this.authService.isSuperAdmin()) {
      this.router.navigate(['/dashboard']);
      return;
    }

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
    
    const payload: any = {
      nombre: this.user.nombre,
      apellido: this.user.apellido,
      email: this.user.email,
      username: this.user.username,
      telefono: this.user.telefono,
      estado: this.user.estado,
      rol: this.user.rol
    };

    if (this.user.password && this.user.password.trim() !== '') {
      payload.password = this.user.password;
    }

    if (this.isEdit && this.userId) {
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
