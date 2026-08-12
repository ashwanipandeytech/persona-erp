import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-testing-records',
  imports: [RouterLink],
  templateUrl: './testing-records.html',
  styleUrl: './testing-records.css'
})
export class TestingRecords {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Testing Records...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
