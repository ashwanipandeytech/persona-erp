import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-track-orders',
  imports: [RouterLink],
  templateUrl: './track-orders.html',
  styleUrl: './track-orders.css'
})
export class TrackOrders {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Track Orders...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
