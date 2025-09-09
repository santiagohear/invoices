import { Product } from './product.model';

export interface InvoiceDetail {
  id: number;
  idFactura: number;
  idProducto: number;
  cantidadDeProducto: number;
  precioUnitarioProducto: number;
  subTotalProducto: number;
  notas: string;
  producto?: Product;
}