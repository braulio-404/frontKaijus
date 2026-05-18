import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  template: `
    <div class="login-container">
      <div class="login-card glass-panel">
        <div class="logo">
          <div class="logo-icon">KC</div>
        </div>
        <h2>Bienvenido de Nuevo</h2>
        <p class="subtitle">Accede al panel de control de inventario</p>

        <form (submit)="onSubmit($event)">
          <div class="form-group">
            <label class="form-label">Usuario</label>
            <input type="text" class="form-control" placeholder="Ingresa tu usuario" required>
          </div>
          
          <div class="form-group">
            <label class="form-label">Contraseña</label>
            <input type="password" class="form-control" placeholder="••••••••" required>
          </div>

          <button type="submit" class="btn btn-primary w-100 mt-4">Iniciar Sesión</button>
        </form>

        <div class="footer-links">
          <a href="#" class="forgot-password">¿Olvidaste tu contraseña?</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at top right, rgba(59, 130, 246, 0.15), transparent 50%),
                  radial-gradient(circle at bottom left, rgba(14, 165, 233, 0.15), transparent 50%);
    }

    .login-card {
      width: 100%;
      max-width: 420px;
      padding: 3rem 2.5rem;
      text-align: center;
      animation: fadeIn 0.5s ease-out;
    }

    .logo {
      display: flex;
      justify-content: center;
      margin-bottom: 1.5rem;
    }

    .logo-icon {
      width: 64px;
      height: 64px;
      background: var(--color-accent1);
      color: var(--color-primary);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 2rem;
      box-shadow: 0 8px 24px rgba(59, 130, 246, 0.3);
    }

    h2 {
      margin-bottom: 0.5rem;
      font-size: 1.75rem;
    }

    .subtitle {
      color: rgba(248, 250, 252, 0.6);
      margin-bottom: 2.5rem;
      font-size: 0.95rem;
    }

    form {
      text-align: left;
    }

    .w-100 {
      width: 100%;
    }

    .mt-4 {
      margin-top: 1.5rem;
    }

    .footer-links {
      margin-top: 2rem;
      font-size: 0.9rem;
    }

    .forgot-password {
      color: rgba(248, 250, 252, 0.6);
    }
    .forgot-password:hover {
      color: var(--color-accent2);
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class Login {
  constructor(private router: Router) {}

  onSubmit(event: Event) {
    event.preventDefault();
    // Navegar temporalmente al dashboard al hacer login
    this.router.navigate(['/dashboard']);
  }
}

