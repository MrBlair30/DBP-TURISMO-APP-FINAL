import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { InicioComponent } from './componentes/inicio/inicio.component';
import { ExplorarComponent } from './componentes/explorar/explorar.component';
import { AcercaComponent } from './componentes/acerca/acerca.component';
import { NavbarComponent } from './componentes/navbar/navbar.component';
import { FooterComponent } from './componentes/footer/footer.component';
import { HabitacionesComponent } from './componentes/habitaciones/habitaciones.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';
//import { LeafletModule } from '@asymmetrik/ngx-leaflet';
import { GalapagosComponent } from './componentes/galapagos/galapagos.component';
import { GuayaquilComponent } from './componentes/guayaquil/guayaquil.component';
import { QuitoComponent } from './componentes/quito/quito.component';
import { CuencaComponent } from './componentes/cuenca/cuenca.component';
import { PortoviejoComponent } from './componentes/portoviejo/portoviejo.component';
import { FormsModule } from '@angular/forms';
import { LoginComponent } from './componentes/login/login.component';
import { RegisterComponent } from './componentes/register/register.component';

@NgModule({
  declarations: [
    AppComponent,
    InicioComponent,
    ExplorarComponent,
    AcercaComponent,
    NavbarComponent,
    FooterComponent,
    HabitacionesComponent,
    GalapagosComponent,
    GuayaquilComponent,
    QuitoComponent,
    CuencaComponent,
    PortoviejoComponent,
    LoginComponent,
    RegisterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
