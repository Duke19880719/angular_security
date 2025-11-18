import { Routes } from '@angular/router';
import { Login } from './login/login';
export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        component: Login,
        title: '首頁'
    },

];
