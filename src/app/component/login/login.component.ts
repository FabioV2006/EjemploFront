
import { Component, inject } from  '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from  '@angular/forms';
import { Router } from  '@angular/router';
import { CommonModule } from  '@angular/common';
import { MatCardModule } from  '@angular/material/card';
import { MatFormFieldModule } from  '@angular/material/form-field';
import { MatInputModule } from  '@angular/material/input';
import { MatButtonModule } from  '@angular/material/button';
import { MatIconModule } from  '@angular/material/icon';
import { AuthService } from  '../../service/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, MatCardModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private  fb = inject(FormBuilder);
  private  router = inject(Router);
  private  authService = inject(AuthService);


  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  errorMsg = '';


  onSubmit() {
    if (this.loginForm.valid) {
      const  credentials = {
        username:  this.loginForm.value.username!,
        password:  this.loginForm.value.password!
      };



      this.authService.login(credentials).subscribe({
        next: (res) => {
          if (res.token) {
            this.authService.setSession(res.token, credentials.username);
            this.router.navigate(['/home']);
          }
        },

        error: (e) => {
          console.error(e);
          this.errorMsg = 'Credenciales incorrectas';
        }
      });
    }
  }
}
