import { Component, inject, signal, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Settings } from '../services/settings';
import { Tasks } from '../services/tasks';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  private http = inject(HttpClient);
  settings = inject(Settings);
  tasksService = inject(Tasks);

  weather = signal('Loading...');
  showNotifications = signal(false);
  currentTime = signal(new Date());

  ngOnInit() {
    // Fetch weather
    this.http
      .get<any>(
        'https://api.open-meteo.com/v1/forecast?latitude=51.50&longitude=-0.12&current_weather=true',
      )
      .subscribe({
        next: (data) => this.weather.set(data.current_weather.temperature + '°C'),
        error: () => this.weather.set('--'),
      });

    // Update time every minute
    setInterval(() => this.currentTime.set(new Date()), 60000);
  }

  toggleNotifications() {
    this.showNotifications.update((v) => !v);
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}
