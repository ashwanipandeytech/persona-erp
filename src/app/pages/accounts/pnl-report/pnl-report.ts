import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-pnl-report',
  imports: [RouterLink],
  templateUrl: './pnl-report.html',
  styleUrl: './pnl-report.css'
})
export class PnlReport {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Profit & Loss...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
