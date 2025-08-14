import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  cedula: string = ''; // Agregado para la cédula
  password: string = '';
  error: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    const data = {
      email: this.email,
      cedula: this.cedula // puedes pedir solo email, o email + cédula para mayor seguridad
    };

    this.http.post('http://localhost:8000/api/clientes/login/', data)
      .subscribe({
        next: (res: any) => {
          this.error = '';
          // Guarda el usuario en localStorage
          if (res.cliente) {
            localStorage.setItem('usuario', JSON.stringify(res.cliente));
          }
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.error = err.error?.error || 'Error en el inicio de sesión';
        }
      });
  }
}
