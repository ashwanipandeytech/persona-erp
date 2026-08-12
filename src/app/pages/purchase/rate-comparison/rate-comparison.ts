import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-rate-comparison',
  imports: [RouterLink],
  templateUrl: './rate-comparison.html',
  styleUrl: './rate-comparison.css'
})
export class RateComparison {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Rate Comparison...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
