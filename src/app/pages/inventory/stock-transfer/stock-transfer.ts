import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-stock-transfer',
  imports: [RouterLink],
  templateUrl: './stock-transfer.html',
  styleUrl: './stock-transfer.css'
})
export class StockTransfer {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Stock Transfer...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
