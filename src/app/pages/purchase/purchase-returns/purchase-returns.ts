import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-purchase-returns',
  imports: [RouterLink],
  templateUrl: './purchase-returns.html',
  styleUrl: './purchase-returns.css'
})
export class PurchaseReturns {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Purchase Returns...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
