import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-warranty-claims',
  imports: [RouterLink],
  templateUrl: './warranty-claims.html',
  styleUrl: './warranty-claims.css'
})
export class WarrantyClaims {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Warranty Claims...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
