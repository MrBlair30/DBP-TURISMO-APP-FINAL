import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router'; // Importa ActivatedRoute

@Component({
  selector: 'app-habitaciones',
  standalone: false,
  templateUrl: './habitaciones.component.html',
  styleUrls: ['./habitaciones.component.css']
})
export class HabitacionesComponent implements OnInit {
  habitaciones: any[] = [];
  cargando: boolean = false;
  error: string = '';
  lugarId: number | null = null; // Variable para almacenar el ID del lugar

  mostrarFormulario: boolean = false;
  habitacionSeleccionada: any = null;
  formulario: any = {
    nombre: '',
    email: '',
    telefono: '',
    fechaEntrada: '',
    fechaSalida: '',
    personas: 1,
    comentarios: ''
  };

  agendarHabitacion(hab: any) {
    this.habitacionSeleccionada = hab;
    this.mostrarFormulario = true;
    // Opcional: puedes prellenar algunos campos si lo deseas
  }

  cerrarFormulario() {
    this.mostrarFormulario = false;
    this.habitacionSeleccionada = null;
    this.formulario = {
      nombre: '',
      email: '',
      telefono: '',
      fechaEntrada: '',
      fechaSalida: '',
      personas: 1,
      comentarios: ''
    };
  }

  enviarFormulario() {
    if (!this.habitacionSeleccionada) {
      alert('No se ha seleccionado una habitación.');
      return;
    }

    const reservaData = {
      nombre: this.formulario.nombre,
      email: this.formulario.email,
      telefono: this.formulario.telefono,
      fecha_inicio: this.formulario.fechaEntrada,
      fecha_fin: this.formulario.fechaSalida,
      personas: this.formulario.personas,
      comentarios: this.formulario.comentarios,
      habitacion: this.habitacionSeleccionada.id // Asegúrate que este campo sea el ID correcto
    };

    this.http.post('http://localhost:8000/api/reservas/', reservaData)
      .subscribe({
        next: (res) => {
          this.cerrarFormulario();
        },
        error: (err) => {
          let msg = 'Error al agendar la habitación.';
          if (err.error && typeof err.error === 'object') {
            msg += '\n' + Object.values(err.error).join('\n');
          }
          alert(msg);
        }
      });
  }

  constructor(private http: HttpClient, private route: ActivatedRoute) {} // Inyecta ActivatedRoute

  ngOnInit(): void {
    // Obtén el ID del lugar desde la URL
    this.route.params.subscribe(params => {
      this.lugarId = +params['id']; // Convierte el parámetro 'id' a número
      this.obtenerHabitaciones(); // Llama a obtenerHabitaciones con el ID
    });
  }

  obtenerHabitaciones(): void {
    if (!this.lugarId) {
      this.error = 'No se proporcionó un ID de lugar válido.';
      return;
    }

    this.cargando = true;
    this.error = '';

    // Usa el ID del lugar en la URL de la API
    this.http.get<any[]>(`http://localhost:8000/api/lugares/${this.lugarId}/habitaciones/`)
      .subscribe({
        next: (data) => {
          this.habitaciones = data;
          this.cargando = false;
        },
        error: (err) => {
          console.error(err);
          this.error = 'No se pudieron cargar las habitaciones.';
          this.cargando = false;
        }
      });
  }
}
