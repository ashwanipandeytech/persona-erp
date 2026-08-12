import { Injectable, signal } from '@angular/core';

export type UserRole = 
  | 'Managing Director'
  | 'General Manager'
  | 'Production Manager'
  | 'Production Supervisor'
  | 'Purchase Manager'
  | 'Store Manager'
  | 'Quality Inspector'
  | 'Packing Supervisor'
  | 'Dispatch Executive'
  | 'Sales Manager'
  | 'Sales Executive'
  | 'Accounts Manager'
  | 'HR Manager'
  | 'Service & Warranty Executive'
  | 'R&D Manager'
  | 'Dealer Login'
  | 'Admin'
  | null;
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentRole = signal<UserRole>(this.getInitialRole());
  
  public role = this.currentRole.asReadonly();

  private getInitialRole(): UserRole {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('erp_role');
      if (saved) return saved as UserRole;
    }
    return null;
  }

  login(role: UserRole): boolean {
    this.currentRole.set(role);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('erp_role', role || '');
    }
    return true;
  }

  logout(): void {
    this.currentRole.set(null);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('erp_role');
    }
  }

  isAuthenticated(): boolean {
    return this.currentRole() !== null;
  }
}
