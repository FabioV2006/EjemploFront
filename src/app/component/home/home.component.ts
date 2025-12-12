import { Component, OnInit, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { BaseChartDirective } from 'ng2-charts';

import { ChartData, ChartType, ChartOptions, Chart, ArcElement, Tooltip, Legend, Title } from 'chart.js';

import { GuiaTuristicoService } from '../../service/GuiaTuristico.service';

import { Reporte } from '../../model/reporte.model';

import { AuthService } from '../../service/auth.service';


Chart.register(ArcElement, Tooltip, Legend, Title);

@Component({
  selector: 'app-home',
  imports: [CommonModule, BaseChartDirective],
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent implements OnInit {
  private guiaturisitcoService = inject(GuiaTuristicoService);
  private authService = inject(AuthService);

  reporteData: Reporte[] = [];

  public LineChartOptions: ChartOptions =
    {
      responsive: true,
      maintainAspectRatio: false,
    };

  public LineChartData: ChartData<'line'> =
    {
      labels: [],
      datasets: [
        {
          data: [],
        }
      ]
    };

  public LineChartType: ChartType = 'line';

  get isAdmin(): boolean {
    return this.authService.hasRole('ADMINISTRADOR');
  }

  ngOnInit() {
    this.CargarDatos();
  };

  CargarDatos() {
    this.guiaturisitcoService.ListarGuiasPorPromedio().subscribe(
      {
        next: (data) => {
          this.reporteData = data;
          this.LineChartData = {
            labels: data.map(d => d.nombreguiaturistico),
            datasets: [
              {
                data: data.map(d => d.puntuacionpromedio)
              }
            ]
          };
        },
        error: (e) => console.error("ERROR: ", e)
      }
    );
  }
}
