import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ExplorarComponent } from './componentes/explorar/explorar.component';
import { GalapagosComponent } from './componentes/galapagos/galapagos.component';
import { GuayaquilComponent } from './componentes/guayaquil/guayaquil.component';
import { AcercaComponent } from './componentes/acerca/acerca.component';
import { InicioComponent } from './componentes/inicio/inicio.component';
import { HabitacionesComponent } from './componentes/habitaciones/habitaciones.component';
import { QuitoComponent } from './componentes/quito/quito.component';
import { CuencaComponent } from './componentes/cuenca/cuenca.component';
import { PortoviejoComponent } from './componentes/portoviejo/portoviejo.component';
import { LoginComponent } from './componentes/login/login.component';
import { RegisterComponent } from './componentes/register/register.component';

const routes: Routes = [
  { path: 'explorar', component: ExplorarComponent },
  { path: '', component: InicioComponent },
  { path: 'acerca', component: AcercaComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'galapagos', component: GalapagosComponent },
  { path: 'guayaquil', component: GuayaquilComponent },
  { path: 'quito', component: QuitoComponent },
  { path: 'cuenca', component: CuencaComponent },
  { path: 'portoviejo', component: PortoviejoComponent },
  { path: 'lugares/:id/habitaciones', component: HabitacionesComponent},
  { path: '', redirectTo: '/mapa', pathMatch: 'full' },
  { path: '**', redirectTo: '' } // Ruta comodín
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}