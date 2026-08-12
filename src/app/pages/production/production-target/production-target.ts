import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-production-target',
  imports: [RouterLink],
  templateUrl: './production-target.html',
  styleUrl: './production-target.css'
})
export class ProductionTarget {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Production Target...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
