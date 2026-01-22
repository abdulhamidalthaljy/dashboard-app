import { Component, inject, signal, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  private http = inject(HttpClient);

  title = signal('My Productivity Hub');
  weather = signal('Loading...');

  ngOnInit() {
    // Fetch weather for London
    this.http
      .get<any>(
        'https://api.open-meteo.com/v1/forecast?latitude=51.50&longitude=-0.12&current_weather=true',
      )
      .subscribe({
        next: (data) => this.weather.set(data.current_weather.temperature + '°C'),
        error: () => this.weather.set('Unavailable'),
      });
  }
}
