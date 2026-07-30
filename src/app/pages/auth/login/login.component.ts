import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { CajaService } from '../../../services/caja.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private cajaService = inject(CajaService);

  usernameOrEmail = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  onSubmit() {
    this.errorMessage = '';
    if (!this.usernameOrEmail || !this.password) {
      this.errorMessage = 'Por favor complete todos los campos.';
      return;
    }
    this.isLoading = true;
    this.authService.login(this.usernameOrEmail, this.password).subscribe({
      next: () => {
        this.isLoading = false;
        // Validar que se haga el inicio de caja al iniciar sesión
        this.cajaService.checkActiveCaja().subscribe({
          next: (hasActive) => {
            if (hasActive) {
              this.router.navigate(['/dashboard']);
            } else {
              this.router.navigate(['/caja'], { queryParams: { forceOpen: 'true' } });
            }
          },
          error: (err) => {
            console.error('Error al validar caja tras login:', err);
            // Ante cualquier fallo del servicio de caja, redirigir a dashboard por seguridad
            this.router.navigate(['/dashboard']);
          }
        });
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Login error:', err);
        this.errorMessage = err.error?.message || 'Usuario o contraseña incorrectos';
      }
    });
  }
}
