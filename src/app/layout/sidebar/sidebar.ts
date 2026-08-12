import { Component, inject, computed } from '@angular/core';

import { AuthService } from '../../core/auth/auth';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  private authService = inject(AuthService);
  private router = inject(Router);

  role = this.authService.role;

  navLinks = computed(() => {
    const r = this.role();
    if (!r) return [];

    const links = [{ name: 'Dashboard', icon: '📊', route: '/' }];
    
    const isExecutive = r === 'Admin' || r === 'Managing Director' || r === 'General Manager';

    if (r === 'Admin') {
      links.push({ name: 'RBAC Security Matrix', icon: '🛡️', route: '/admin/rbac' });
    }

    if (isExecutive || r === 'Sales Manager' || r === 'Sales Executive') {
      links.push({ name: 'Sales & Quotations', icon: '💰', route: '/sales' });
      links.push({ name: 'Price List', icon: '📋', route: '/sales/price-list' });
      links.push({ name: 'Discounts', icon: '🏷️', route: '/sales/discounts' });
      links.push({ name: 'Sales Orders', icon: '📝', route: '/sales/orders' });
      links.push({ name: 'Invoices', icon: '🧾', route: '/sales/invoices' });
      links.push({ name: 'Outstanding', icon: '⏳', route: '/sales/outstanding' });
      links.push({ name: 'Analytics', icon: '📈', route: '/sales/analytics' });
    }

    if (r === 'Dealer Login') {
      links.push({ name: 'Place Order', icon: '🛒', route: '/order' });
      links.push({ name: 'Track Orders', icon: '🚚', route: '/track' });
      links.push({ name: 'My Ledger', icon: '📓', route: '/ledger' });
      links.push({ name: 'Warranty Claims', icon: '🛡️', route: '/claims' });
      links.push({ name: 'Download Price List', icon: '📄', route: '/dealer/download-price-list' });
      links.push({ name: 'Raise Complaint', icon: '📝', route: '/dealer/raise-complaint' });
      links.push({ name: 'Download Invoice', icon: '🧾', route: '/dealer/download-invoice' });
    }

    if (isExecutive || r === 'Purchase Manager') {
      links.push({ name: 'Purchase & Vendors', icon: '🛒', route: '/purchase' });
      links.push({ name: 'RFQ & Quotes', icon: '📄', route: '/purchase/rfq' });
      links.push({ name: 'Rate Comparison', icon: '⚖️', route: '/purchase/rates' });
      links.push({ name: 'Purchase Orders', icon: '📝', route: '/purchase/orders' });
      links.push({ name: 'Material Receipt (GRN)', icon: '📥', route: '/purchase/receipt' });
      links.push({ name: 'Purchase Returns', icon: '📤', route: '/purchase/returns' });
      links.push({ name: 'Vendor Performance', icon: '⭐', route: '/purchase/performance' });
    }

    if (isExecutive || r === 'Store Manager') {
      links.push({ name: 'Inventory & Audit', icon: '📦', route: '/inventory' });
      links.push({ name: 'Raw Materials', icon: '🏭', route: '/inventory/raw' });
      links.push({ name: 'Finished Goods', icon: '🎁', route: '/inventory/finished' });
      links.push({ name: 'Spare Parts', icon: '🔧', route: '/inventory/spares' });
      links.push({ name: 'Barcode System', icon: '🔣', route: '/inventory/barcoding' });
      links.push({ name: 'Stock Transfer', icon: '🔄', route: '/inventory/transfer' });
      links.push({ name: 'Stock Adjustment', icon: '⚖️', route: '/inventory/adjustment' });
    }

    if (isExecutive || r === 'Production Manager' || r === 'Production Supervisor') {
      links.push({ name: 'Production Hub', icon: '🏭', route: '/production' });
      links.push({ name: 'Material Issue', icon: '📤', route: '/production/material-issue' });
      links.push({ name: 'Assembly Tracking', icon: '⚙️', route: '/production/assembly' });
      links.push({ name: 'Testing Status', icon: '🧪', route: '/production/testing' });
      links.push({ name: 'Daily Production', icon: '📅', route: '/production/daily' });
      links.push({ name: 'Production Target', icon: '🎯', route: '/production/target' });
      links.push({ name: 'Productivity Report', icon: '📊', route: '/production/productivity' });
      links.push({ name: 'Work Orders', icon: '📝', route: '/production/work-orders' });
      links.push({ name: 'Machine Maintenance', icon: '🔧', route: '/production/maintenance' });
    }

    if (isExecutive || r === 'Quality Inspector') {
      links.push({ name: 'QC & Inspections', icon: '🔍', route: '/qc' });
      links.push({ name: 'Incoming Material', icon: '📥', route: '/qc/incoming' });
      links.push({ name: 'Rejection Tracking', icon: '❌', route: '/qc/rejection' });
      links.push({ name: 'CAPA Report', icon: '📋', route: '/qc/capa' });
      links.push({ name: 'Root Cause Analysis', icon: '🔬', route: '/qc/root-cause' });
    }

    if (isExecutive || r === 'Packing Supervisor') {
      links.push({ name: 'Packing & Cartons', icon: '📦', route: '/dispatch' });
      links.push({ name: 'Carton Management', icon: '🗃️', route: '/dispatch/carton' });
    }

    if (isExecutive || r === 'Dispatch Executive') {
      links.push({ name: 'Dispatch & Transport', icon: '🚚', route: '/dispatch/tracking' });
      links.push({ name: 'Invoice Verification', icon: '🧾', route: '/dispatch/verification' });
      links.push({ name: 'Delivery Confirmation', icon: '✅', route: '/dispatch/delivery' });
    }

    if (isExecutive || r === 'HR Manager') {
      links.push({ name: 'HR & Payroll', icon: '👥', route: '/hr' });
      links.push({ name: 'Attendance', icon: '⏰', route: '/hr/attendance' });
      links.push({ name: 'Payroll & Salary', icon: '💰', route: '/hr/payroll' });
      links.push({ name: 'Leave Management', icon: '🏖️', route: '/hr/leave-management' });
      links.push({ name: 'PF & ESI Records', icon: '📜', route: '/hr/pf-esi' });
      links.push({ name: 'Performance Eval', icon: '⭐', route: '/hr/performance-evaluation' });
      links.push({ name: 'Training Records', icon: '🎓', route: '/hr/training-records' });
    }

    if (isExecutive || r === 'Accounts Manager') {
      links.push({ name: 'Accounts & Ledger', icon: '📓', route: '/accounts' });
      links.push({ name: 'Cash Book', icon: '💵', route: '/accounts/cash-book' });
      links.push({ name: 'Journal', icon: '📓', route: '/accounts/journal' });
      links.push({ name: 'Payment Vouchers', icon: '🧾', route: '/accounts/vouchers' });
      links.push({ name: 'Bank Reconciliation', icon: '🏦', route: '/accounts/reconciliation' });
      links.push({ name: 'GST & Taxes', icon: '🏛️', route: '/accounts/gst' });
      links.push({ name: 'Payables & Receivables', icon: '💳', route: '/accounts/payables' });
      links.push({ name: 'Profit & Loss', icon: '📈', route: '/accounts/pnl' });
    }

    if (isExecutive || r === 'Service & Warranty Executive') {
      links.push({ name: 'Service & Warranty', icon: '🔧', route: '/service' });
      links.push({ name: 'Complaint Reg', icon: '📝', route: '/service/complaint-registration' });
      links.push({ name: 'Warranty Validation', icon: '🔍', route: '/service/warranty-validation' });
      links.push({ name: 'Replacement Tracking', icon: '🔄', route: '/service/replacement-tracking' });
      links.push({ name: 'Complaint History', icon: '📚', route: '/service/complaint-history' });
    }

    if (isExecutive || r === 'R&D Manager') {
      links.push({ name: 'R&D & Engineering', icon: '🔬', route: '/randd' });
      links.push({ name: 'Prototype Mgmt', icon: '🧪', route: '/randd/prototype' });
      links.push({ name: 'BOM Approval', icon: '✅', route: '/randd/bom-approval' });
      links.push({ name: 'Testing Records', icon: '📋', route: '/randd/testing' });
      links.push({ name: 'Product Release', icon: '🚀', route: '/randd/release' });
    }

    return links;
  });

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
