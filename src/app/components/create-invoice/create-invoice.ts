import { Component } from '@angular/core';
import { Customer } from '../../models/customer.model';
import { Invoice } from '../../models/invoice.model';
import { InvoicesService } from '../../services/invoices';

@Component({
  selector: 'app-create-invoice',
  imports: [],
  templateUrl: './create-invoice.html',
  styleUrl: './create-invoice.css'
})
export class CreateInvoice {
  invoices: Invoice[] = [];
  customers: Customer[] = [];

  constructor(private invoiceService: InvoicesService) {

  }
}
