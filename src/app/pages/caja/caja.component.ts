import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CajaService, Caja, CreateCajaDto, UpdateCajaBalanceDto } from '../../services/caja.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-caja',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './caja.component.html',
  styleUrl: './caja.component.css'
})
export class CajaComponent implements OnInit {
  cajas: Caja[] = [];
  selectedCaja: Caja | null = null;
  currentUser: any = null;

  // Control de modales
  showCreateModal = false;
  showMovementModal = false;
  showCloseModal = false;

  // Estado del formulario de Apertura de Caja
  newCaja: CreateCajaDto = {
    usuario: '',
    montoEfectivo: 0,
    montoTransferencia: 0,
    comentarios: 'Apertura de caja inicial'
  };

  // Estado del formulario de Movimiento (Ingreso / Egreso)
  movement: UpdateCajaBalanceDto = {
    tipoMovimiento: 'ingreso',
    medio: 'efectivo',
    monto: 0,
    comentario: ''
  };

  // Estado del formulario de Cierre/Cuadre
  closeCajaForm = {
    realEfectivo: 0,
    realTransferencia: 0,
    comentario: ''
  };

  errorMessage = '';

  constructor(
    private cajaService: CajaService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getUser();
    if (this.currentUser) {
      this.newCaja.usuario = this.currentUser.nombre || this.currentUser.username;
    }
    
    // Cargar cajas primero
    this.cajaService.getCajas().subscribe({
      next: (res) => {
        if (res.ok) {
          this.cajas = res.cajas;
          if (this.cajas.length > 0) {
            this.selectedCaja = this.cajas[0];
          }
        }
        
        // Revisar si se debe forzar apertura de caja
        this.route.queryParams.subscribe(params => {
          if (params['forceOpen'] === 'true') {
            this.cajaService.checkActiveCaja().subscribe(hasActive => {
              if (!hasActive) {
                this.openCreateModal();
              }
            });
          }
        });
        
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar cajas', err);
      }
    });
  }

  loadData() {
    this.cajaService.getCajas().subscribe({
      next: (res) => {
        if (res.ok) {
          this.cajas = res.cajas;
          
          if (this.cajas.length > 0) {
            if (!this.selectedCaja) {
              // Selecciona la más reciente por defecto
              this.selectedCaja = this.cajas[0];
            } else {
              // Actualiza los valores de la seleccionada
              const updated = this.cajas.find(c => c.id === this.selectedCaja!.id);
              if (updated) {
                this.selectedCaja = updated;
              }
            }
          }
          // Refrescar estado global en el servicio
          this.cajaService.checkActiveCaja().subscribe();
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar cajas', err);
      }
    });
  }

  selectCaja(caja: Caja) {
    this.selectedCaja = caja;
    this.showMovementModal = false;
    this.showCloseModal = false;
    this.cdr.detectChanges();
  }

  openCreateModal() {
    this.newCaja = {
      usuario: this.currentUser ? (this.currentUser.nombre || this.currentUser.username) : '',
      montoEfectivo: 0,
      montoTransferencia: 0,
      comentarios: 'Apertura de caja inicial'
    };
    this.errorMessage = '';
    this.showCreateModal = true;
    this.cdr.detectChanges();
  }

  closeCreateModal() {
    this.showCreateModal = false;
    this.cdr.detectChanges();
  }

  openMovementModal(tipo: 'ingreso' | 'egreso') {
    if (!this.selectedCaja) return;
    this.movement = {
      tipoMovimiento: tipo,
      medio: 'efectivo',
      monto: 0,
      comentario: ''
    };
    this.errorMessage = '';
    this.showMovementModal = true;
    this.cdr.detectChanges();
  }

  closeMovementModal() {
    this.showMovementModal = false;
    this.cdr.detectChanges();
  }

  openCloseCajaModal() {
    if (!this.selectedCaja) return;
    this.closeCajaForm = {
      realEfectivo: this.selectedCaja.montoEfectivo,
      realTransferencia: this.selectedCaja.montoTransferencia,
      comentario: ''
    };
    this.errorMessage = '';
    this.showCloseModal = true;
    this.cdr.detectChanges();
  }

  closeCloseModal() {
    this.showCloseModal = false;
    this.cdr.detectChanges();
  }

  onSubmitCreate() {
    if (!this.newCaja.usuario) {
      this.errorMessage = 'El usuario es obligatorio.';
      return;
    }
    this.cajaService.crearCaja(this.newCaja).subscribe({
      next: (res) => {
        if (res.ok) {
          this.showCreateModal = false;
          this.selectedCaja = res.caja;
          this.loadData();
        } else {
          this.errorMessage = res.message || 'Error al crear la caja';
        }
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error en el servidor al abrir la caja.';
        console.error(err);
      }
    });
  }

  onSubmitMovement() {
    if (!this.selectedCaja) return;
    if (this.movement.monto <= 0) {
      this.errorMessage = 'El monto debe ser mayor a 0.';
      return;
    }
    if (!this.movement.comentario) {
      this.errorMessage = 'El comentario es obligatorio.';
      return;
    }
    
    this.cajaService.registrarMovimiento(this.selectedCaja.id, this.movement).subscribe({
      next: (res) => {
        if (res.ok) {
          this.showMovementModal = false;
          this.selectedCaja = res.caja;
          this.loadData();
        } else {
          this.errorMessage = res.message || 'Error al registrar el movimiento';
        }
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error en el servidor al registrar el movimiento.';
        console.error(err);
      }
    });
  }

  onSubmitClose() {
    if (!this.selectedCaja) return;

    const expectedEfectivo = this.selectedCaja.montoEfectivo;
    const expectedTransferencia = this.selectedCaja.montoTransferencia;

    const diffEfectivo = this.closeCajaForm.realEfectivo - expectedEfectivo;
    const diffTransferencia = this.closeCajaForm.realTransferencia - expectedTransferencia;

    const userDisplay = this.currentUser ? (this.currentUser.nombre || this.currentUser.username) : 'Usuario';
    const formatMoney = (val: number) => (val >= 0 ? '+' : '') + val.toLocaleString('es-CL');

    const closureComment = `[CIERRE] Caja Cerrada por ${userDisplay}.
- Efectivo Real: $${this.closeCajaForm.realEfectivo.toLocaleString('es-CL')} (Diferencia: $${formatMoney(diffEfectivo)})
- Transferencia Real: $${this.closeCajaForm.realTransferencia.toLocaleString('es-CL')} (Diferencia: $${formatMoney(diffTransferencia)})
- Observaciones: ${this.closeCajaForm.comentario || 'Ninguna'}`;

    // Enviamos monto 0 (ajustando la regla @Min(0) en el backend) para que el balance en caja no se altere al cerrar.
    this.cajaService.registrarMovimiento(this.selectedCaja.id, {
      tipoMovimiento: 'egreso',
      medio: 'efectivo',
      monto: 0,
      comentario: closureComment
    }).subscribe({
      next: (res) => {
        if (res.ok) {
          this.showCloseModal = false;
          this.selectedCaja = res.caja;
          this.loadData();
        } else {
          this.errorMessage = res.message || 'Error al cerrar la caja';
        }
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error en el servidor al cerrar la caja.';
        console.error(err);
      }
    });
  }

  isActiveCaja(caja: Caja): boolean {
    if (!caja) return false;
    const today = new Date();
    const cajaDate = new Date(caja.fecha);
    const isToday = cajaDate.getFullYear() === today.getFullYear() &&
                    cajaDate.getMonth() === today.getMonth() &&
                    cajaDate.getDate() === today.getDate();
    const isClosed = caja.comentarios && caja.comentarios.includes('[CIERRE]');
    return isToday && !isClosed;
  }

  isClosedCaja(caja: Caja): boolean {
    if (!caja) return false;
    return !!(caja.comentarios && caja.comentarios.includes('[CIERRE]'));
  }

  getCommentsList(comments: string): string[] {
    if (!comments) return [];
    return comments.split('\n').filter(c => c.trim() !== '');
  }

  formatDate(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('es-CL', options);
  }
}
