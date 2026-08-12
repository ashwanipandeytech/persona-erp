import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-maintenance',
  imports: [RouterLink],
  templateUrl: './maintenance.html',
  styleUrl: './maintenance.css'
})
export class Maintenance {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Machine Maintenance...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
