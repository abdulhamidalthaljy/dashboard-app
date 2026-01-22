import { Component, inject, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseChartDirective } from 'ng2-charts';
import { ChartOptions } from 'chart.js';
import { Tasks, Task } from '../services/tasks';
import { Settings } from '../services/settings';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  tasksService = inject(Tasks);
  settings = inject(Settings);

  tasks = this.tasksService.tasks;
  newTaskName = '';
  selectedPriority = signal<'low' | 'medium' | 'high'>('medium');

  // Stats cards data
  statsCards = computed(() => [
    {
      label: 'Total Tasks',
      value: this.tasksService.totalTasks(),
      icon: '📋',
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Completed',
      value: this.tasksService.completedTasks(),
      icon: '✅',
      color: 'from-green-500 to-green-600',
    },
    {
      label: 'Pending',
      value: this.tasksService.pendingTasks(),
      icon: '⏳',
      color: 'from-orange-500 to-orange-600',
    },
    {
      label: 'Completion',
      value: this.tasksService.completionRate() + '%',
      icon: '📈',
      color: 'from-purple-500 to-purple-600',
    },
  ]);

  add() {
    if (this.newTaskName.trim()) {
      this.tasksService.addTask(this.newTaskName, this.selectedPriority());
      this.newTaskName = '';
    }
  }

  toggleTask(id: number) {
    this.tasksService.toggleTask(id);
  }

  deleteTask(id: number) {
    this.tasksService.deleteTask(id);
  }

  getPriorityColor(priority: string): string {
    const colors: Record<string, string> = {
      high: 'bg-red-100 text-red-700 border-red-200',
      medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      low: 'bg-green-100 text-green-700 border-green-200',
    };
    return colors[priority] || colors['medium'];
  }

  // Dynamic chart data
  pieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
    },
  };

  pieChartLabels = computed(() => ['Pending', 'Completed']);
  pieChartDatasets = computed(() => [
    {
      data: [this.tasksService.pendingTasks(), this.tasksService.completedTasks()],
      backgroundColor: ['#f97316', '#22c55e'],
    },
  ]);
  pieChartLegend = true;
}
