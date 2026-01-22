import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseChartDirective } from 'ng2-charts';
import { ChartOptions } from 'chart.js';
import { Tasks } from '../services/tasks';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  // Inject the service
  private tasksService = inject(Tasks);

  // Expose the signal to the HTML
  tasks = this.tasksService.tasks;

  newTaskName = '';

  add() {
    if (this.newTaskName.trim()) {
      this.tasksService.addTask(this.newTaskName);
      this.newTaskName = ''; // Reset input
    }
  }

  // Pie Chart Config
  public pieChartOptions: ChartOptions<'pie'> = { responsive: false };
  public pieChartLabels = ['Pending', 'Done'];
  public pieChartDatasets = [
    {
      data: [3, 5],
    },
  ];
  public pieChartLegend = true;
}
