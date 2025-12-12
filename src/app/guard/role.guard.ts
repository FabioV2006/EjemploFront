import { CanActivateFn, Router } from  '@angular/router';

import { inject } from  '@angular/core';

import { AuthService } from  '../service/auth.service';



export  const  roleGuard: CanActivateFn = (route, state) => {

  const  router = inject(Router);

  const  authService = inject(AuthService);

  const  requiredRole = route.data['role'];



  if (authService.isLoggedIn() && authService.hasRole(requiredRole)) {

    return  true;

  } else {

    router.navigate(['/home-vilca-villanueva']);

    return  false;

  }

};
