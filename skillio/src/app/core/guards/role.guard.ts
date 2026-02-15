import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard = (roles: string[]) => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const user = authService.currentUserValue;

    if (!user) {
      return router.navigate(['/auth/login']);
    }

    // Allow trainers to access learner routes (they can be learners too)
    if (roles.includes('learner') && (user.role === 'learner' || user.role === 'trainer')) {
      return true;
    }

    // Standard role check
    if (roles.includes(user.role)) {
      return true;
    }

    // Redirect to home if they don't have the required role
    return router.navigate(['/']);
  };
};
