import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { CajaService } from '../../services/caja.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  private router = inject(Router);
  private cajaService = inject(CajaService);

  sidebarOpen = false;
  hasActiveCaja = false;
  private cajaSub?: Subscription;

  ngOnInit(): void {
    this.cajaSub = this.cajaService.hasActiveCaja$.subscribe(hasActive => {
      this.hasActiveCaja = hasActive;
    });
    // Realizar validación inicial del estado de la caja
    this.cajaService.checkActiveCaja().subscribe();
  }

  ngOnDestroy(): void {
    if (this.cajaSub) {
      this.cajaSub.unsubscribe();
    }
  }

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
