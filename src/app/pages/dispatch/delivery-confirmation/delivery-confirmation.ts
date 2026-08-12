import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-delivery-confirmation',
  imports: [RouterLink],
  templateUrl: './delivery-confirmation.html',
  styleUrl: './delivery-confirmation.css'
})
export class DeliveryConfirmation {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Delivery Confirmation...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
