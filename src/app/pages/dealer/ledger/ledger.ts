import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-ledger',
  imports: [RouterLink],
  templateUrl: './ledger.html',
  styleUrl: './ledger.css'
})
export class Ledger {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for My Ledger...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
