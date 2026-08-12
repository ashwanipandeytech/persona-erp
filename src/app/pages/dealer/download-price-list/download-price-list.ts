import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-download-price-list',
  imports: [RouterLink],
  templateUrl: './download-price-list.html',
  styleUrl: './download-price-list.css'
})
export class DownloadPriceList {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Download Price List...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
