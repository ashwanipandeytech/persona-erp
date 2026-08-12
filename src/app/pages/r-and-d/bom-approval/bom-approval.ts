import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-bom-approval',
  imports: [RouterLink],
  templateUrl: './bom-approval.html',
  styleUrl: './bom-approval.css'
})
export class BomApproval {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for BOM Approval...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
