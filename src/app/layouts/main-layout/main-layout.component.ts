import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  sidebarOpen = false;

  toggleSidebar(event: Event) {
    event.stopPropagation();
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar() {
    this.sidebarOpen = false;
  }

  getUserName(): string {
    const user = this.authService.getUser();
    if (user) {
      return `${user.nombre || ''} ${user.apellido || ''}`.trim() || user.username || 'Usuario';
    }
    return 'Usuario';
  }

  getUserInitial(): string {
    const user = this.authService.getUser();
    if (user && user.nombre) {
      return user.nombre.charAt(0).toUpperCase();
    }
    if (user && user.username) {
      return user.username.charAt(0).toUpperCase();
    }
    return 'U';
  }

  logout(event: Event) {
    event.preventDefault();
    this.authService.logout();
  }
}
