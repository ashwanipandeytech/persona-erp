import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-payroll',
  imports: [RouterLink],
  templateUrl: './payroll.html',
  styleUrl: './payroll.css'
})
export class Payroll {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Payroll Processing...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
