import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-carton-management',
  imports: [RouterLink],
  templateUrl: './carton-management.html',
  styleUrl: './carton-management.css'
})
export class CartonManagement {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Carton Management...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
