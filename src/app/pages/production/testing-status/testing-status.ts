import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-testing-status',
  imports: [RouterLink],
  templateUrl: './testing-status.html',
  styleUrl: './testing-status.css'
})
export class TestingStatus {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Testing Status...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
