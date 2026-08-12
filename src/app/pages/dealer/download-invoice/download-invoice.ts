import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-download-invoice',
  imports: [RouterLink],
  templateUrl: './download-invoice.html',
  styleUrl: './download-invoice.css'
})
export class DownloadInvoice {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Download Invoice...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
