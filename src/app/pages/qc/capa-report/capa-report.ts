import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-capa-report',
  imports: [RouterLink],
  templateUrl: './capa-report.html',
  styleUrl: './capa-report.css'
})
export class CapaReport {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for CAPA Report...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
