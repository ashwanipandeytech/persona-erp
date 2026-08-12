import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-finished-goods',
  imports: [RouterLink],
  templateUrl: './finished-goods.html',
  styleUrl: './finished-goods.css'
})
export class FinishedGoods {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Finished Goods...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
