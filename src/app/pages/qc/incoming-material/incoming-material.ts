import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-incoming-material',
  imports: [RouterLink],
  templateUrl: './incoming-material.html',
  styleUrl: './incoming-material.css'
})
export class IncomingMaterial {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Incoming Material QC...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
