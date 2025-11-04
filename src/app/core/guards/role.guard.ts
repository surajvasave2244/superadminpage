import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
} from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../models/role.enum';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const expectedRoles: Role[] = route.data['roles'];

    const user = this.authService.currentUserValue;
    if (!user) {
      this.router.navigate(['/auth/login']);
      return false;
    }

    if (expectedRoles && !expectedRoles.includes(user.role)) {
      // Unauthorized - redirect or show error
      this.router.navigate(['/auth/login']);
      return false;
    }

    return true;
  }
}
