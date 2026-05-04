import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class TecnicoGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  // Restringe a rota ao perfil técnico
  canActivate(): boolean {
    if (this.authService.getProfile() === 'tecnico') {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}
