import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Settings as SettingsService } from '../services/settings';

@Component({
  selector: 'app-settings',
  imports: [FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {
  settingsService = inject(SettingsService);

  // Local form state for profile editing
  editingProfile = signal(false);
  profileForm = signal({
    name: this.settingsService.userProfile().name,
    email: this.settingsService.userProfile().email,
  });

  // Available avatars
  avatars = ['👤', '😀', '🎮', '💻', '🚀', '🌟', '🎯', '🔥', '💡', '🎨'];

  toggleProfileEdit() {
    if (this.editingProfile()) {
      // Save changes
      this.settingsService.updateProfile(this.profileForm());
    }
    this.editingProfile.update((v) => !v);
  }

  cancelEdit() {
    this.profileForm.set({
      name: this.settingsService.userProfile().name,
      email: this.settingsService.userProfile().email,
    });
    this.editingProfile.set(false);
  }

  selectAvatar(avatar: string) {
    this.settingsService.updateProfile({ avatar });
  }

  updateNotification(key: string, value: boolean) {
    this.settingsService.updateNotifications({ [key]: value });
  }
}
