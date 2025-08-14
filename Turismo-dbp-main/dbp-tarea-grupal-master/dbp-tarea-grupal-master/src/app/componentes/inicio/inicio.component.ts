import { Component, AfterViewInit } from '@angular/core';
import * as L from 'leaflet';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: false,
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements AfterViewInit {
  lugares: { nombre: string; coords: [number, number]; ruta: string }[] = [
      { nombre: 'Galápagos', coords: [-0.9538, -90.9656], ruta: '/galapagos' },
      { nombre: 'Guayaquil', coords: [-2.170998, -79.922359], ruta: '/guayaquil' },
      { nombre: 'Quito', coords: [-0.1807, -78.4678], ruta: '/quito' },
      { nombre: 'Cuenca', coords: [-2.9006, -79.0045], ruta: '/cuenca' },
      { nombre: 'Portoviejo', coords: [-1.0547, -80.4525], ruta: '/portoviejo' },
      
    ];
  
    constructor(private router: Router) {}
  
    ngAfterViewInit(): void {
      const map = L.map('map').setView([-1.8312, -78.1834], 6);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '© OpenStreetMap contributors'
      }).addTo(map);
  
      this.lugares.forEach(lugar => {
        const mark = L.marker(lugar.coords, {
          icon: L.icon({
            iconSize: [25, 41],
            iconAnchor: [13, 41],
            iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
            shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png'
          })
        }).addTo(map);
        mark.bindPopup(lugar.nombre);
        mark.on('click', () => {
          this.router.navigate([lugar.ruta]);
        });
      });
    }
}