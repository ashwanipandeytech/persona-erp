import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-vendor-performance',
  imports: [RouterLink],
  templateUrl: './vendor-performance.html',
  styleUrl: './vendor-performance.css'
})
export class VendorPerformance {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Vendor Performance...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
