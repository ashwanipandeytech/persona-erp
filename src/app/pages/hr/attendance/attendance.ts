import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-attendance',
  imports: [RouterLink],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css'
})
export class Attendance {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Attendance Management...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
