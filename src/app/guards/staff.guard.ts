import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class StaffGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  // Permite acesso aos perfis de equipe interna: admin e técnico
  canActivate(): boolean {
    const profile = this.authService.getProfile();
    if (profile === 'admin' || profile === 'tecnico') {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}
