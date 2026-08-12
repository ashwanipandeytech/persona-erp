import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-packing',
  imports: [RouterLink],
  templateUrl: './packing.html',
  styleUrl: './packing.css'
})
export class Packing {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Packing Module...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
