// src/app/services/cuenta.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Cuenta {
  id: number;
  numeroCuenta: string;
  tipoCuenta: string; // "Ahorros" o "Corriente"
  saldo: number;
  clienteId: number;
}

@Injectable({
  providedIn: 'root'
})
export class CuentaService {
  private apiUrl = `${environment.apiUrl}/cuentas`;

  constructor(private http: HttpClient) {}

  obtenerCuentas(): Observable<Cuenta[]> {
    return this.http.get<Cuenta[]>(this.apiUrl);
  }

  obtenerCuentaPorId(id: number): Observable<Cuenta> {
    return this.http.get<Cuenta>(`${this.apiUrl}/${id}`);
  }

  crearCuenta(cuenta: Cuenta): Observable<Cuenta> {
    return this.http.post<Cuenta>(this.apiUrl, cuenta);
  }

  actualizarCuenta(id: number, cuenta: Cuenta): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, cuenta);
  }

  eliminarCuenta(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
