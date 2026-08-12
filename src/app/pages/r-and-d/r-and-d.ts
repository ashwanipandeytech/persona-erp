import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../core/ui/toast/toast';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-r-and-d',
  imports: [RouterLink, CommonModule],
  templateUrl: './r-and-d.html',
  styleUrl: './r-and-d.css'
})
export class RAndD {
  private toast = inject(Toast);

  action1() {
    this.toast.show('Processing action for R&D Dashboard...', 'info');
  }

  action2(item: string) {
    this.toast.show('Action successful for ' + item, 'success');
  }
}
