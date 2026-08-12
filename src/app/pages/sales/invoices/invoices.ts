import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-invoices',
  imports: [RouterLink],
  templateUrl: './invoices.html',
  styleUrl: './invoices.css',
})
export class Invoices {
  private toast = inject(Toast);

  generateInvoice() {
    this.toast.show('Drafting new Tax Invoice...', 'info');
  }

  downloadInvoice(id: string) {
    this.toast.show(`Downloading PDF for ${id}...`, 'success');
  }
}
