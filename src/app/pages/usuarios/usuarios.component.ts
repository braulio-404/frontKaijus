import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UsuariosService, Usuario } from '../../services/usuarios.service';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [RouterLink, CommonModule, ConfirmModalComponent],
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css'
})
export class UsuariosComponent implements OnInit, OnDestroy {
  usuarios: Usuario[] = [];
  showDeleteModal = false;
  itemToDelete: number | null = null;
  private routerSub?: Subscription;

  constructor(
    private usuariosService: UsuariosService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  get isSuperAdmin(): boolean {
    return this.authService.isSuperAdmin();
  }

  ngOnInit(): void {
    this.loadData();

    this.routerSub = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.loadData();
    });
  }

  ngOnDestroy(): void {
    if (this.routerSub) {
      this.routerSub.unsubscribe();
    }
  }

  loadData() {
    this.usuariosService.getUsuarios().subscribe(data => {
      this.usuarios = data;
      this.cdr.detectChanges(); // Forzar la detección de cambios para actualizar el HTML de inmediato
    });
  }

  confirmDelete(id: number) {
    this.itemToDelete = id;
    this.showDeleteModal = true;
  }

  executeDelete() {
    if (this.itemToDelete !== null) {
      this.usuariosService.softDeleteUsuario(this.itemToDelete).subscribe(() => {
        this.loadData();
      });
    }
    this.showDeleteModal = false;
    this.itemToDelete = null;
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.itemToDelete = null;
  }
}
