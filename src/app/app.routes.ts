import { Routes } from  '@angular/router';

import { authGuard } from  './guard/auth.guard';

import { LoginComponent} from './component/login/login.component';

import {HomeComponent} from './component/home/home.component';


export  const  routes: Routes = [

// Ruta por defecto redirige a login

  { path:  '', redirectTo:  'login', pathMatch:  'full' },

// Login - SIN GUARD (públi ca)

  { path:  'login', component:  LoginComponent },

// Home - Solo requiere autenticación

  {

    path:  'home',

    component:  HomeComponent,

    canActivate: [authGuard]

  },


];
