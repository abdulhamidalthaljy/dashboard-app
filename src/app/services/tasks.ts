import { Injectable, signal, computed } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  dueDate?: Date;
}

@Injectable({
  providedIn: 'root',
})
export class Tasks {
  private nextId = 4;

  tasks = signal<Task[]>([
    { id: 1, title: 'Buy Milk', completed: false, priority: 'low', createdAt: new Date() },
    { id: 2, title: 'Learn Angular', completed: true, priority: 'high', createdAt: new Date() },
    { id: 3, title: 'Fix Bug #404', completed: false, priority: 'medium', createdAt: new Date() },
  ]);

  // Computed stats
  totalTasks = computed(() => this.tasks().length);
  completedTasks = computed(() => this.tasks().filter((t) => t.completed).length);
  pendingTasks = computed(() => this.tasks().filter((t) => !t.completed).length);
  completionRate = computed(() => {
    const total = this.totalTasks();
    return total > 0 ? Math.round((this.completedTasks() / total) * 100) : 0;
  });

  addTask(title: string, priority: 'low' | 'medium' | 'high' = 'medium') {
    const newTask: Task = {
      id: this.nextId++,
      title,
      completed: false,
      priority,
      createdAt: new Date(),
    };
    this.tasks.update((curr) => [...curr, newTask]);
  }

  toggleTask(id: number) {
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  }

  deleteTask(id: number) {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }

  updatePriority(id: number, priority: 'low' | 'medium' | 'high') {
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, priority } : task)),
    );
  }
}
