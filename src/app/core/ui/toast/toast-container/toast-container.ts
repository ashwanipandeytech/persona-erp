import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Toast } from '../toast';

@Component({
  selector: 'app-toast-container',
  imports: [CommonModule],
  templateUrl: './toast-container.html',
  styleUrl: './toast-container.css'
})
export class ToastContainer {
  public toastService = inject(Toast);
}
