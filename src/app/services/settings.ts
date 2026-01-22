import { Injectable, signal, computed, effect } from '@angular/core';

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  taskReminders: boolean;
  weeklyDigest: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Settings {
  // Theme
  darkMode = signal(false);

  // User Profile
  userProfile = signal<UserProfile>({
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: '👤',
  });

  // Notifications
  notifications = signal<NotificationSettings>({
    email: true,
    push: true,
    taskReminders: true,
    weeklyDigest: false,
  });

  // Sidebar collapsed state
  sidebarCollapsed = signal(false);

  // Computed greeting based on time
  greeting = computed(() => {
    const hour = new Date().getHours();
    const name = this.userProfile().name.split(' ')[0];
    if (hour < 12) return `Good morning, ${name}! ☀️`;
    if (hour < 17) return `Good afternoon, ${name}! 🌤️`;
    return `Good evening, ${name}! 🌙`;
  });

  constructor() {
    // Load settings from localStorage
    this.loadSettings();

    // Auto-save settings when they change
    effect(() => {
      const settings = {
        darkMode: this.darkMode(),
        userProfile: this.userProfile(),
        notifications: this.notifications(),
      };
      localStorage.setItem('app-settings', JSON.stringify(settings));
    });
  }

  private loadSettings() {
    const saved = localStorage.getItem('app-settings');
    if (saved) {
      try {
        const settings = JSON.parse(saved);
        if (settings.darkMode !== undefined) this.darkMode.set(settings.darkMode);
        if (settings.userProfile) this.userProfile.set(settings.userProfile);
        if (settings.notifications) this.notifications.set(settings.notifications);
      } catch (e) {
        console.error('Failed to load settings', e);
      }
    }
  }

  toggleDarkMode() {
    this.darkMode.update((v) => !v);
  }

  updateProfile(profile: Partial<UserProfile>) {
    this.userProfile.update((current) => ({ ...current, ...profile }));
  }

  updateNotifications(settings: Partial<NotificationSettings>) {
    this.notifications.update((current) => ({ ...current, ...settings }));
  }

  toggleSidebar() {
    this.sidebarCollapsed.update((v) => !v);
  }
}
