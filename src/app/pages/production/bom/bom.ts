import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-bom',
  imports: [RouterLink],
  templateUrl: './bom.html',
  styleUrl: './bom.css'
})
export class Bom {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Bill of Materials...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
