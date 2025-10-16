import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-reportes',
  templateUrl: './reportes.component.html'
})
export class ReportesComponent {
  clientesActivos: any[] = [];
  retirosFuera: any[] = [];

  constructor(private http: HttpClient) {}

  obtenerClientesActivos() {
    this.http.get<any[]>(`${environment.apiUrl}/reportes/clientes-mas-activos`).subscribe(res => this.clientesActivos = res, err => alert('Error al cargar reporte'));
  }

  obtenerRetirosFuera() {
    this.http.get<any[]>(`${environment.apiUrl}/reportes/retiros-fuera-ciudad`).subscribe(res => this.retirosFuera = res, err => alert('Error al cargar reporte'));
  }
}
