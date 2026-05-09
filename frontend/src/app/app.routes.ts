import { Routes } from '@angular/router';
import { UsuariosComponent } from './componentes/usuarios/usuarios.component';
import { GruposComponent } from './componentes/grupos/grupos.component';
import { GrupoDetalleComponent } from './componentes/grupo-detalle/grupo-detalle.component';
import { DeudoresComponent } from './componentes/deudores/deudores.component';

export const routes: Routes = [
  { path: '', redirectTo: '/grupos', pathMatch: 'full' },
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'grupos', component: GruposComponent },
  { path: 'grupos/:id', component: GrupoDetalleComponent },
  { path: 'deudores', component: DeudoresComponent },
  { path: '**', redirectTo: '/grupos' }
];