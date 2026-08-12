import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-work-orders',
  imports: [RouterLink],
  templateUrl: './work-orders.html',
  styleUrl: './work-orders.css'
})
export class WorkOrders {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Work Orders...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
