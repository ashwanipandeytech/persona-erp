import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-raise-complaint',
  imports: [RouterLink],
  templateUrl: './raise-complaint.html',
  styleUrl: './raise-complaint.css'
})
export class RaiseComplaint {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Raise Complaint...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
