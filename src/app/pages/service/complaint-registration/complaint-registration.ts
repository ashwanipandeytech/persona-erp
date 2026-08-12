import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-complaint-registration',
  imports: [RouterLink],
  templateUrl: './complaint-registration.html',
  styleUrl: './complaint-registration.css'
})
export class ComplaintRegistration {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Complaint Registration...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
