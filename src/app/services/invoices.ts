import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Invoice } from '../models/invoice.model';

@Injectable({
  providedIn: 'root'
})
export class InvoicesService {
  private apiUrl = 'https://localhost:7203/api/invoices';

  constructor(private http: HttpClient) {}

  getInvoices(): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(this.apiUrl);
  }

  getInvoicesByFilter(idCliente?: number, numeroFactura?: string): Observable<Invoice[]> {
    const params: any = {};
    if (idCliente) params.idCliente = idCliente;
    if (numeroFactura) params.numeroFactura = numeroFactura;
    return this.http.get<Invoice[]>(`${this.apiUrl}`, { params });
  }

  createInvoice(invoice: Invoice): Observable<any> {
    return this.http.post(this.apiUrl, invoice);
  }
}
