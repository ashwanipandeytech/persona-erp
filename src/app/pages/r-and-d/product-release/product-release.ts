import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-product-release',
  imports: [RouterLink],
  templateUrl: './product-release.html',
  styleUrl: './product-release.css'
})
export class ProductRelease {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Product Release...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
