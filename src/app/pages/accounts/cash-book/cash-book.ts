import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-cash-book',
  imports: [RouterLink],
  templateUrl: './cash-book.html',
  styleUrl: './cash-book.css'
})
export class CashBook {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Cash Book...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
