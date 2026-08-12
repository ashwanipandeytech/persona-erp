import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-warranty-validation',
  imports: [RouterLink],
  templateUrl: './warranty-validation.html',
  styleUrl: './warranty-validation.css'
})
export class WarrantyValidation {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Warranty Validation...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
