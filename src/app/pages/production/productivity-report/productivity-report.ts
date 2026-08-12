import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-productivity-report',
  imports: [RouterLink],
  templateUrl: './productivity-report.html',
  styleUrl: './productivity-report.css'
})
export class ProductivityReport {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Productivity Report...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
