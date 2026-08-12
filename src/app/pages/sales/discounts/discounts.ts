import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-discounts',
  imports: [RouterLink],
  templateUrl: './discounts.html',
  styleUrl: './discounts.css'
})
export class Discounts {
  private toast = inject(Toast);

  addDiscount() {
    this.toast.show('Creating new Discount Scheme...', 'info');
  }

  toggleStatus(scheme: string) {
    this.toast.show(`Status updated for ${scheme}`, 'success');
  }
}
