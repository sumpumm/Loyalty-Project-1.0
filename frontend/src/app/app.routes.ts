import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Landing } from './landing/landing';
import { Register } from './register/register';
import { UserDashboard } from './user-dashboard/user-dashboard';


export const routes: Routes = [
    {path: '', component: Landing},
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'dashboard', component: UserDashboard },
];
