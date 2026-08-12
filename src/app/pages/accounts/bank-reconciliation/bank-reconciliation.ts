import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-bank-reconciliation',
  imports: [RouterLink],
  templateUrl: './bank-reconciliation.html',
  styleUrl: './bank-reconciliation.css'
})
export class BankReconciliation {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Bank Reconciliation...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
