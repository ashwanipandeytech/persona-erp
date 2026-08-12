import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-outstanding-report',
  imports: [RouterLink],
  templateUrl: './outstanding-report.html',
  styleUrl: './outstanding-report.css',
})
export class OutstandingReport {
  private toast = inject(Toast);

  sendReminder(customer: string) {
    this.toast.show(`Payment reminder sent to ${customer} via Email and SMS.`, 'success');
  }

  exportReport() {
    this.toast.show('Exporting Outstanding Report to Excel...', 'info');
  }
}
