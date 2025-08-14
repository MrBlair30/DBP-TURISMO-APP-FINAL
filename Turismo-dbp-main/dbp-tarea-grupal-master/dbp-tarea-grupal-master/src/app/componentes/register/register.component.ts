import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  nombre: string = '';
  apellido: string = '';
  cedula: string = '';
  email: string = '';
  telefono: string = '';
  password: string = '';
  error: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  register() {
    const data = {
      nombre: this.nombre,
      apellido: this.apellido,
      cedula: this.cedula,
      email: this.email,
      telefono: this.telefono
    };

    this.http.post('http://localhost:8000/api/clientes/register/', data)
      .subscribe({
        next: (res: any) => {
          this.error = '';
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.error = err.error?.error || 'Error en el registro';
        }
      });
  }
}
