import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../../core/services/auth.service';

interface NavItem {
    label: string;
    route: string;
    icon: string;
    badge?: number;
}

@Component({
    selector: 'app-trainer-layout',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        MatToolbarModule,
        MatSidenavModule,
        MatIconModule,
        MatButtonModule,
        MatMenuModule,
        MatListModule,
        MatBadgeModule,
        MatDividerModule
    ],
    templateUrl: './trainer-layout.component.html',
    styleUrls: ['./trainer-layout.component.scss']
})
export class TrainerLayoutComponent {
    private authService = inject(AuthService);
    private router = inject(Router);

    sidenavOpened = signal(true);
    currentUser = toSignal(this.authService.currentUser$);

    navItems: NavItem[] = [
        { label: 'Dashboard', route: '/trainer/dashboard', icon: 'dashboard' },
        { label: 'My Courses', route: '/trainer/courses', icon: 'school' },
        { label: 'Students', route: '/trainer/students', icon: 'people' },
        { label: 'Analytics', route: '/trainer/analytics', icon: 'analytics' },
    ];

    toggleSidenav() {
        this.sidenavOpened.update(val => !val);
    }

    switchToLearnerMode() {
        this.authService.setMode('learner');
        this.router.navigate(['/learner/dashboard']);
    }

    navigateToTraining() {
        this.router.navigate(['/learner/training']);
    }

    navigateToBlog() {
        this.router.navigate(['/learner/blog']);
    }

    navigateToEvents() {
        this.router.navigate(['/learner/events']);
    }

    logout() {
        if (confirm('Are you sure you want to logout?')) {
            this.authService.logout();
        }
    }

    navigateToProfile() {
        this.router.navigate(['/profile']);
    }

    navigateToSettings() {
        this.router.navigate(['/settings']);
    }
}
