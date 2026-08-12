import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';

@Component({
  selector: 'app-customer-master',
  imports: [RouterLink],
  templateUrl: './customer-master.html',
  styleUrl: './customer-master.css',
})
export class CustomerMaster {
  private toast = inject(Toast);

  addCustomer() {
    this.toast.show('Opening Add Customer Modal...', 'info');
  }

  exportData() {
    this.toast.show('Exporting customer data to Excel...', 'success');
  }

  editCustomer(id: string) {
    this.toast.show(`Editing customer ${id}`, 'info');
  }
}
