import { Component, inject } from  '@angular/core';

import { RouterOutlet } from  '@angular/router';

import { NavbarComponent } from  './component/navbar/navbar.component';

import { AuthService } from  './service/auth.service';



@Component({
  selector:  'app-root',
  standalone:  true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl:  './app.component.html',
  styles: []
})
export  class  AppComponent {

  title = 'Efront-Vilca-Villanueva';

  public  authService = inject(AuthService);

}
