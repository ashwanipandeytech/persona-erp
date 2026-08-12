import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-complaint-history',
  imports: [RouterLink],
  templateUrl: './complaint-history.html',
  styleUrl: './complaint-history.css'
})
export class ComplaintHistory {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Complaint History...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
