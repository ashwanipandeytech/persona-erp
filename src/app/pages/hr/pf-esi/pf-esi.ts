import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-pf-esi',
  imports: [RouterLink],
  templateUrl: './pf-esi.html',
  styleUrl: './pf-esi.css'
})
export class PfEsi {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for PF & ESI Records...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
