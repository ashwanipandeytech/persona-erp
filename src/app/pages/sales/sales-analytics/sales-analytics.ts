import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../core/ui/toast/toast';


@Component({
  selector: 'app-sales-analytics',
  imports: [RouterLink],
  templateUrl: './sales-analytics.html',
  styleUrl: './sales-analytics.css'
})
export class SalesAnalytics {
  private toast = inject(Toast);

  downloadReport() {
    this.toast.show('Generating Sales Performance PDF...', 'success');
  }
}
