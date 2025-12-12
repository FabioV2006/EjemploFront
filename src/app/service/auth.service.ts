import { HttpClient } from  '@angular/common/http';

import { Injectable, inject } from  '@angular/core';

import { Observable } from  'rxjs';

import { LoginCredentials, LoginResponse } from  '../model/auth.model';



@Injectable({ providedIn:  'root' })

export  class  AuthService {

  private  http = inject(HttpClient);

  private  baseUrl = 'http://localhost:8080';



  login(credentials: LoginCredentials): Observable<LoginResponse> {

    return  this.http.post<LoginResponse>(`${this.baseUrl}/api/auth/login`, credentials);

  }



  setSession(token: string, username: string) {

    sessionStorage.setItem('token', token);

    sessionStorage.setItem('username', username);

    try {

      const  payload = JSON.parse(atob(token.split('.')[1]));

      const  roles = payload.authorities || payload.roles || [];

      sessionStorage.setItem('roles', JSON.stringify(roles));

    } catch (e) {

      sessionStorage.setItem('roles', JSON.stringify([]));

    }

  }



  logout() {

    sessionStorage.clear();

  }



  isLoggedIn(): boolean {

    return !!sessionStorage.getItem('token');

  }



  getUsername(): string {

    return  sessionStorage.getItem('username') || '';

  }



  getUserRole(): string {

    const  roles = JSON.parse(sessionStorage.getItem('roles') || '[]');

    if (roles.some((r: any) =>  r.authority?.includes('ADMINISTRADOR'))) {

      return  'ADMINISTRADOR';

    } else  if (roles.some((r: any) =>  r.authority?.includes('JEFE'))) {

      return  'JEFE';

    }

    return  'USER';

  }



  getToken(): string {

    return  sessionStorage.getItem('token') || '';

  }



  hasRole(role: string): boolean {

    const  roles = JSON.parse(sessionStorage.getItem('roles') || '[]');

    return  roles.some((r: any) =>  r.authority?.includes(role));

  }

}
