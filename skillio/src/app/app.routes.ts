import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  // Auth Routes (Lazy Loaded)
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/pages/login/login.component').then(m => m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () => import('./features/auth/pages/register/register.component').then(m => m.RegisterComponent)
      },
      {
        path: 'forgot-password',
        loadComponent: () => import('./features/auth/pages/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
      }
    ]
  },

  // Trainer Routes (Lazy Loaded with Guards)
  {
    path: 'trainer',
    // canActivate: [authGuard, roleGuard(['trainer'])], // Uncomment when ready to enforce
    loadComponent: () => import('./features/trainer/layout/trainer-layout.component').then(m => m.TrainerLayoutComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/trainer/pages/dashboard/dashboard.component').then(m => m.TrainerDashboardComponent)
      },
      {
        path: 'courses/new',
        loadComponent: () => import('./features/trainer/pages/course-form/course-form.component').then(m => m.TrainerCourseFormComponent)
      },
      {
        path: 'courses/:id/edit',
        loadComponent: () => import('./features/trainer/pages/course-form/course-form.component').then(m => m.TrainerCourseFormComponent)
      },
      {
        path: 'courses',
        loadComponent: () => import('./features/trainer/pages/courses/courses.component').then(m => m.TrainerCoursesComponent)
      },
      {
        path: 'students',
        loadComponent: () => import('./features/trainer/pages/students/students.component').then(m => m.TrainerStudentsComponent)
      },
      {
        path: 'analytics',
        loadComponent: () => import('./features/trainer/pages/analytics/analytics.component').then(m => m.TrainerAnalyticsComponent)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Learner Routes (Lazy Loaded with Guards)
  {
    path: 'learner',
    component: undefined, // MainLayout is loaded via children wrapper usually or we can lazy load the layout too. 
    // The existing structure had MainLayoutComponent at root for learner pages.
    // Let's keep the existing structure but lazy load the children components.
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/learner/pages/dashboard/dashboard.component').then(m => m.LearnerDashboardComponent),
        // canActivate: [authGuard]
      },
      {
        path: 'training',
        loadComponent: () => import('./features/learner/pages/training-catalogue/training-catalogue.component').then(m => m.TrainingCatalogueComponent)
      },
      {
        path: 'events',
        loadComponent: () => import('./features/learner/pages/events/events.component').then(m => m.EventsComponent)
      },
      {
        path: 'events/:id',
        loadComponent: () => import('./features/learner/pages/event-detail/event-detail.component').then(m => m.EventDetailComponent)
      },
      {
        path: 'certifications',
        loadComponent: () => import('./features/learner/pages/certifications/certifications.component').then(m => m.CertificationsComponent)
      },
    ]
  },

  // Admin Routes
  {
    path: 'admin',
    loadComponent: () => import('./layout/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/admin/pages/dashboard/dashboard.component').then(m => m.AdminDashboardComponent)
      },
      {
        path: 'courses',
        loadComponent: () => import('./features/admin/pages/course-management/course-management.component').then(m => m.CourseManagementComponent)
      },
      {
        path: 'reports',
        loadComponent: () => import('./features/admin/pages/reports-analytics/reports-analytics.component').then(m => m.ReportsAnalyticsComponent)
      },
      {
        path: 'gestion-entreprise',
        loadComponent: () => import('./features/admin/pages/gestion-entreprise/gestion-entreprise.component').then(m => m.GestionEntrepriseComponent)
      },
      {
        path: 'abonnement-paiement',
        loadComponent: () => import('./features/admin/pages/abonnement-paiement/abonnement-paiement.component').then(m => m.AbonnementPaiementComponent)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Public/Landing (Root)
  {
    path: '',
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/learner/pages/landing/landing.component').then(m => m.LandingComponent)
      }
    ]
  },

  { path: '**', redirectTo: '' }
];
