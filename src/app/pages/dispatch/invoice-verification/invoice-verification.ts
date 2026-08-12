import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-invoice-verification',
  imports: [RouterLink],
  templateUrl: './invoice-verification.html',
  styleUrl: './invoice-verification.css'
})
export class InvoiceVerification {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Invoice Verification...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
