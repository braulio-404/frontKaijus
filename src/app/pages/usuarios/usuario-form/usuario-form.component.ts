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
  errors: { [key: string]: string } = {};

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
    if (!this.validateForm()) return;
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
      this.usuariosService.updateUsuario(this.userId, payload).subscribe({
        next: () => {
          this.router.navigate(['/usuarios']);
        },
        error: (err) => {
          this.mapErrors(err);
        }
      });
    } else {
      this.usuariosService.createUsuario(payload).subscribe({
        next: () => {
          this.router.navigate(['/usuarios']);
        },
        error: (err) => {
          this.mapErrors(err);
        }
      });
    }
  }

  validateForm(): boolean {
    this.errors = {};
    let isValid = true;

    if (!this.user.nombre?.trim()) {
      this.errors['nombre'] = 'Falta agregar nombre';
      isValid = false;
    }
    if (!this.user.apellido?.trim()) {
      this.errors['apellido'] = 'Falta agregar apellido';
      isValid = false;
    }
    if (!this.user.email?.trim()) {
      this.errors['email'] = 'Falta agregar correo electrónico';
      isValid = false;
    }
    if (!this.user.username?.trim()) {
      this.errors['username'] = 'Falta agregar nombre de usuario';
      isValid = false;
    }
    if (!this.isEdit && !this.user.password?.trim()) {
      this.errors['password'] = 'Falta agregar contraseña';
      isValid = false;
    }
    if (!this.user.telefono?.trim()) {
      this.errors['telefono'] = 'Falta agregar teléfono';
      isValid = false;
    }

    this.cdr.detectChanges();
    return isValid;
  }

  mapErrors(err: any) {
    this.errors = {};
    const messages = err?.error?.message;
    if (Array.isArray(messages)) {
      messages.forEach(msg => {
        this.assignError(msg);
      });
    } else if (typeof messages === 'string') {
      this.assignError(messages);
    }
    this.cdr.detectChanges();
  }

  private assignError(msg: string) {
    const msgLower = msg.toLowerCase();
    if (msgLower.includes('nombre')) {
      this.errors['nombre'] = msg;
    } else if (msgLower.includes('apellido')) {
      this.errors['apellido'] = msg;
    } else if (msgLower.includes('correo') || msgLower.includes('email')) {
      this.errors['email'] = msg;
    } else if (msgLower.includes('usuario') || msgLower.includes('username')) {
      this.errors['username'] = msg;
    } else if (msgLower.includes('contraseña') || msgLower.includes('password')) {
      this.errors['password'] = msg;
    } else if (msgLower.includes('teléfono') || msgLower.includes('telefono')) {
      this.errors['telefono'] = msg;
    } else if (msgLower.includes('estado')) {
      this.errors['estado'] = msg;
    } else if (msgLower.includes('rol')) {
      this.errors['rol'] = msg;
    }
  }

  cancelSave() {
    this.showConfirmModal = false;
  }
}
