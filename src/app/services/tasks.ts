import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Tasks {
  // Move the signal here
  tasks = signal(['Buy Milk', 'Learn Angular', 'Sleep']);

  // Add a method to modify data
  addTask(title: string) {
    this.tasks.update((curr) => [...curr, title]);
  }
}
