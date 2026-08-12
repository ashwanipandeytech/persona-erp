import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-assembly-tracking',
  imports: [RouterLink],
  templateUrl: './assembly-tracking.html',
  styleUrl: './assembly-tracking.css'
})
export class AssemblyTracking {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Assembly Tracking...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
