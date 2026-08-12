import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-material-issue',
  imports: [RouterLink],
  templateUrl: './material-issue.html',
  styleUrl: './material-issue.css'
})
export class MaterialIssue {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for Material Issue...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
