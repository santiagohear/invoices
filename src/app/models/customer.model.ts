import { TipoCliente } from './tipo-cliente.model';

export interface Customer {
  id: number;
  razonSocial: string;
  idTipoCliente: number;
  fechaCreacion: string; // ISO string desde el backend
  rfc: string;
  tipoCliente?: TipoCliente;
}