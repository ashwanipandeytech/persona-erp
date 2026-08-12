import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-barcoding',
  imports: [RouterLink],
  templateUrl: './barcoding.html',
  styleUrl: './barcoding.css'
})
export class Barcoding {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Barcode System...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
