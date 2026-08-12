import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-root-cause',
  imports: [RouterLink],
  templateUrl: './root-cause.html',
  styleUrl: './root-cause.css'
})
export class RootCause {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Root Cause Analysis...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
