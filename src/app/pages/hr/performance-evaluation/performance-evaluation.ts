import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-performance-evaluation',
  imports: [RouterLink],
  templateUrl: './performance-evaluation.html',
  styleUrl: './performance-evaluation.css'
})
export class PerformanceEvaluation {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Performance Evaluation...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
