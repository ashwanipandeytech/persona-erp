import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-journal',
  imports: [RouterLink],
  templateUrl: './journal.html',
  styleUrl: './journal.css'
})
export class Journal {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Journal Entries...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
