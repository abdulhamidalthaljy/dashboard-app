import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Import your new components
import { Sidebar } from './sidebar/sidebar';
import { Header } from './header/header';
import { Dashboard } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  // Add them to this array so the HTML can use them
  imports: [RouterOutlet, Header, Sidebar, Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'dashboard-app';

  // 1. Create state: Sidebar is visible (true) by default
  showSidebar = signal(true);

  // 2. Function to toggle state
  toggleSidebar() {
    this.showSidebar.update((value) => !value);
  }
}
