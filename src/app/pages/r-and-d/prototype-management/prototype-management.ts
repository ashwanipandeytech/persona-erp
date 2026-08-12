import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-prototype-management',
  imports: [RouterLink],
  templateUrl: './prototype-management.html',
  styleUrl: './prototype-management.css'
})
export class PrototypeManagement {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Prototype Management...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
