import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { cajaGuard } from './guards/caja.guard';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent),
        title: 'Acceso - Sistema de Inventario'
    },
    {
        path: '',
        loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
        canActivate: [authGuard],
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },
            {
                path: 'dashboard',
                loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
                canActivate: [cajaGuard],
                title: 'Panel de Control'
            },
            {
                path: 'productos',
                loadComponent: () => import('./pages/productos/productos.component').then(m => m.ProductosComponent),
                canActivate: [cajaGuard],
                title: 'Inventario de Productos'
            },
            {
                path: 'productos/new',
                loadComponent: () => import('./pages/productos/producto-form/producto-form.component').then(m => m.ProductoFormComponent),
                canActivate: [cajaGuard],
                title: 'Nuevo Producto'
            },
            {
                path: 'productos/edit/:id',
                loadComponent: () => import('./pages/productos/producto-form/producto-form.component').then(m => m.ProductoFormComponent),
                canActivate: [cajaGuard],
                title: 'Editar Producto'
            },
            {
                path: 'categorias',
                loadComponent: () => import('./pages/categorias/categorias.component').then(m => m.CategoriasComponent),
                canActivate: [cajaGuard],
                title: 'Gestión de Categorías'
            },
            {
                path: 'categorias/new',
                loadComponent: () => import('./pages/categorias/categoria-form/categoria-form.component').then(m => m.CategoriaFormComponent),
                canActivate: [cajaGuard],
                title: 'Nueva Categoría'
            },
            {
                path: 'categorias/edit/:id',
                loadComponent: () => import('./pages/categorias/categoria-form/categoria-form.component').then(m => m.CategoriaFormComponent),
                canActivate: [cajaGuard],
                title: 'Editar Categoría'
            },
            {
                path: 'usuarios',
                loadComponent: () => import('./pages/usuarios/usuarios.component').then(m => m.UsuariosComponent),
                canActivate: [cajaGuard],
                title: 'Gestión de Usuarios'
            },
            {
                path: 'usuarios/new',
                loadComponent: () => import('./pages/usuarios/usuario-form/usuario-form.component').then(m => m.UsuarioFormComponent),
                canActivate: [cajaGuard],
                title: 'Nuevo Usuario'
            },
            {
                path: 'usuarios/edit/:id',
                loadComponent: () => import('./pages/usuarios/usuario-form/usuario-form.component').then(m => m.UsuarioFormComponent),
                canActivate: [cajaGuard],
                title: 'Editar Usuario'
            },
            {
                path: 'historial',
                loadComponent: () => import('./pages/historial/historial.component').then(m => m.HistorialComponent),
                canActivate: [cajaGuard],
                title: 'Historial de Actividades'
            },
            {
                path: 'ventas',
                loadComponent: () => import('./pages/ventas/ventas.component').then(m => m.VentasComponent),
                canActivate: [cajaGuard],
                title: 'Punto de Venta'
            },
            {
                path: 'ventas/historial',
                loadComponent: () => import('./pages/ventas/historial-ventas/historial-ventas.component').then(m => m.HistorialVentasComponent),
                canActivate: [cajaGuard],
                title: 'Historial de Ventas'
            },
            {
                path: 'caja',
                loadComponent: () => import('./pages/caja/caja.component').then(m => m.CajaComponent),
                title: 'Control de Caja'
            },
            {
                path: 'torneo',
                loadComponent: () => import('./pages/torneo/torneo.component').then(m => m.TorneoComponent),
                canActivate: [cajaGuard],
                title: 'Torneo'
            }
        ]
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
