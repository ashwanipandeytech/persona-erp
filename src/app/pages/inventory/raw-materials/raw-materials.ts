import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-raw-materials',
  imports: [RouterLink],
  templateUrl: './raw-materials.html',
  styleUrl: './raw-materials.css'
})
export class RawMaterials {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Raw Materials...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
