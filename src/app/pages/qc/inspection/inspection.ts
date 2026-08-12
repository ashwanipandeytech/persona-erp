import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-inspection',
  imports: [RouterLink],
  templateUrl: './inspection.html',
  styleUrl: './inspection.css'
})
export class Inspection {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for QC Inspections...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
