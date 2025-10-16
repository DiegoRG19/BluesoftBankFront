import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-cuentas',
  templateUrl: './cuentas.component.html'
})
export class CuentasComponent {
  cuentaId = 1;
  saldo: number | null = null;
  movimientos: any[] = [];
  valor = 0;
  ciudad = '';

  constructor(private http: HttpClient) {}

  consultarSaldo() {
    this.http.get<number>(`${environment.apiUrl}/cuentas/saldo/${this.cuentaId}`)
      .subscribe(res => this.saldo = res, err => alert('Error al consultar saldo'));
  }

  consultarMovimientos() {
    this.http.get<any[]>(`${environment.apiUrl}/cuentas/movimientos/${this.cuentaId}`)
      .subscribe(res => this.movimientos = res, err => alert('Error al consultar movimientos'));
  }

  consignar() {
    this.http.post(`${environment.apiUrl}/cuentas/consignar`, { cuentaId: this.cuentaId, valor: this.valor })
      .subscribe(() => { alert('Consignación realizada'); this.consultarSaldo(); this.consultarMovimientos(); }, err => alert('Error en consignación'));
  }

  retirar() {
    this.http.post(`${environment.apiUrl}/cuentas/retirar`, { cuentaId: this.cuentaId, valor: this.valor, ciudad: this.ciudad })
      .subscribe(() => { alert('Retiro realizado'); this.consultarSaldo(); this.consultarMovimientos(); }, err => alert('Error en retiro'));
  }
}
