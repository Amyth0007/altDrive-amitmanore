import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  private weatherService = inject(WeatherService);
  
  weather: any = null;
  loading = true;
  error = '';

  ngOnInit() {
    this.weatherService.getWeather().subscribe({
      next: (data) => {
        this.weather = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load weather data';
        this.loading = false;
        console.error(err);
      }
    });
  }
}
