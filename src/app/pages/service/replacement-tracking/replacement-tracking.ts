import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-replacement-tracking',
  imports: [RouterLink],
  templateUrl: './replacement-tracking.html',
  styleUrl: './replacement-tracking.css'
})
export class ReplacementTracking {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Replacement Tracking...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
