import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router'; // Importa el servicio Router
import { LugarService } from '../../servicios/lugar.service';

@Component({
  selector: 'app-galapagos',
  standalone: false,
  templateUrl: './galapagos.component.html',
  styleUrl: './galapagos.component.css'
})
export class GalapagosComponent {
  lugares: any[] = [];
  cargando: boolean = false;
  error: string = '';
  lugarSeleccionado: any = null;

  constructor(private http: HttpClient, private router: Router, private lugarService: LugarService) {} // Inyecta el servicio Router

  ngOnInit(): void {
    this.cargarLugares();

    // Suscribirse al servicio para obtener el lugar seleccionado
    this.lugarService.lugarSeleccionado$.subscribe(lugar => {
      console.log('Lugar recibido en ExplorarComponent:', lugar); // Verifica que los datos lleguen correctamente
      this.lugarSeleccionado = lugar;
    });
  }

  cargarLugares(): void {
    this.cargando = true;
    this.error = '';

    this.http.get<any[]>('http://localhost:8000/api/ciudades/1/lugares/') 
      .subscribe({
        next: (data) => {
          this.lugares = data;
          this.cargando = false;
        },
        error: (err) => {
          console.error(err);
          this.error = 'No se pudieron cargar los lugares.';
          this.cargando = false;
        }
      });
  }

  buscarHabitaciones(lugarId: number): void {
    // Redirige a la ruta con el ID del lugar
    this.router.navigate([`/lugares/${lugarId}/habitaciones`]);
  }
}
