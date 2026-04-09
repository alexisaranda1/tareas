import { Routes } from '@angular/router';
import { Bienvenida } from './pages/bienvenida/bienvenida';
import { Login } from './pages/login/login';
import { Error } from './pages/error/error';
import { Registro } from './pages/registro/registro';
import { SobreMi } from './pages/sobre-mi/sobre-mi';

export const routes: Routes = [
    {
        path: "home",
        component: Bienvenida
    },
    { 
        path: "",
        redirectTo: "home", pathMatch: "full"
    },
    {
        path: "login",
        component: Login
    },
    { 
        path:"registro",
        component: Registro
    },
    {
        path: "sobre-mi",
        component: SobreMi
    },
    {
        path: '**', component: Error 
    },
];
