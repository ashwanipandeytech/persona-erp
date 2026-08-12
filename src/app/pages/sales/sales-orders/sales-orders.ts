import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-sales-orders',
  imports: [RouterLink],
  templateUrl: './sales-orders.html',
  styleUrl: './sales-orders.css',
})
export class SalesOrders {
  private toast = inject(Toast);

  addOrder() {
    this.toast.show('Opening Sales Order Entry Form...', 'info');
  }

  processOrder(id: string) {
    this.toast.show(`Sales Order ${id} pushed to Production/Dispatch!`, 'success');
  }
}
