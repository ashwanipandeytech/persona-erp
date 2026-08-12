import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-price-list',
  imports: [RouterLink],
  templateUrl: './price-list.html',
  styleUrl: './price-list.css',
})
export class PriceList {
  private toast = inject(Toast);

  updatePrices() {
    this.toast.show('Importing new price list from Excel...', 'info');
  }
}
