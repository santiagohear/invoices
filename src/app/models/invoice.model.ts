import { InvoiceDetail } from './invoice-detail.model.js';
import { Customer } from './customer.model.js';

export interface Invoice {
  id: number;
  fechaEmisionFactura: string; // en Angular se maneja como string ISO
  idCliente: number;
  numeroFactura: string;
  numeroTotalArticulos: number;
  subTotalFacturas: number;
  totalImpuestos: number;
  totalFactura: number;
  details?: InvoiceDetail[];
  customer?: Customer;
}
