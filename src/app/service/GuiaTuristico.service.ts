import { HttpClient, HttpHeaders } from  '@angular/common/http';

import { Injectable, inject } from  '@angular/core';

import { Observable } from  'rxjs';

import { Reporte} from '../model/reporte.model';

import { AuthService } from  './auth.service';



@Injectable({ providedIn:  'root' })

export  class  GuiaTuristicoService {

  private  http = inject(HttpClient);

  private  authService = inject(AuthService);

  private  baseUrl = 'http://localhost:8080';



  ListarGuiasPorPromedio(): Observable<Reporte[]> {

    const  headers = new  HttpHeaders({

      'Authorization':  `Bearer ${this.authService.getToken()}`

    });




// Backend: @RequestMapping("/vilca") + @GetMapping("/equipos")

    return  this.http.get<Reporte[]>(

      `${this.baseUrl}/vilca/lista`,

      { headers }

    );

  }

}
