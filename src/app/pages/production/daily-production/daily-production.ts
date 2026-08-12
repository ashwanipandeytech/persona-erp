import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-daily-production',
  imports: [RouterLink],
  templateUrl: './daily-production.html',
  styleUrl: './daily-production.css'
})
export class DailyProduction {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Daily Production...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
