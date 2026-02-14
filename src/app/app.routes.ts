import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { CourseDetailsComponent } from './pages/course-details/course-details.component';
import { StudentDashboardComponent } from './pages/student-dashboard/student-dashboard.component';
import { InstructorDashboardComponent } from './pages/instructor-dashboard/instructor-dashboard.component';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            { path: '', component: HomeComponent },
            { path: 'catalog', component: CatalogComponent },
            { path: 'courses/:id', component: CourseDetailsComponent },
            { path: 'student/dashboard', component: StudentDashboardComponent }
        ]
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'register',
        component: RegisterComponent
    },
    {
        path: 'instructor/dashboard',
        component: InstructorDashboardComponent
    },
    {
        path: '**',
        redirectTo: ''
    }
];
