import { Routes } from '@angular/router';
import { Landpage } from './page/landpage/landpage';
import { Login } from './page/login/login';
import { Register } from './page/register/register';
import { Pnfpage } from './page/pnfpage/pnfpage';
import { Dashboard } from './page/dashboard/dashboard';

export const routes: Routes = [
    {
        path:'',component:Landpage
    },
    {
        path:'login',component:Login
    },
    {
        path:'register',component:Register
    },
    {
        path:'dashboard',component:Dashboard
    },
    {
        path:'**',component:Pnfpage
    }
];
