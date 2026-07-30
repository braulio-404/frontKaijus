import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { CajaService } from '../services/caja.service';
import { map } from 'rxjs/operators';

export const cajaGuard: CanActivateFn = (route, state) => {
  const cajaService = inject(CajaService);
  const router = inject(Router);

  // Si ya estamos intentando acceder a caja, dejamos pasar
  if (state.url.includes('/caja')) {
    return true;
  }

  return cajaService.checkActiveCaja().pipe(
    map(hasActive => {
      if (hasActive) {
        return true;
      } else {
        // Redirigir a caja con parámetro forceOpen
        router.navigate(['/caja'], { queryParams: { forceOpen: 'true' } });
        return false;
      }
    })
  );
};
