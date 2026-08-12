import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-material-receipt',
  imports: [RouterLink],
  templateUrl: './material-receipt.html',
  styleUrl: './material-receipt.css'
})
export class MaterialReceipt {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Material Receipt (GRN)...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
