import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-payment-vouchers',
  imports: [RouterLink],
  templateUrl: './payment-vouchers.html',
  styleUrl: './payment-vouchers.css'
})
export class PaymentVouchers {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Payment Vouchers...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
