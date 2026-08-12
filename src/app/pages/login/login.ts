import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { FormsModule } from '@angular/forms';
import { AuthService, UserRole } from '../../core/auth/auth';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  workspace = 'persona-electricals';
  email = 'admin@personaelectricals.com';
  password = 'Admin@12345678';

  roles: UserRole[] = [
    'Managing Director',
    'General Manager',
    'Production Manager',
    'Production Supervisor',
    'Purchase Manager',
    'Store Manager',
    'Quality Inspector',
    'Packing Supervisor',
    'Dispatch Executive',
    'Sales Manager',
    'Sales Executive',
    'Accounts Manager',
    'HR Manager',
    'Service & Warranty Executive',
    'R&D Manager',
    'Dealer Login',
    'Admin'
  ];

  selectedRole: UserRole = 'Admin';

  onRoleChange(event: Event) {
    const role = (event.target as HTMLSelectElement).value as UserRole;
    if (role) {
      this.selectedRole = role;
      const prefix = role.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
      this.email = `${prefix}@personaelectricals.com`;
    }
  }

  onLogin(event: Event) {
    event.preventDefault();
    this.authService.login(this.selectedRole);
    this.router.navigate(['/']);
  }
}


