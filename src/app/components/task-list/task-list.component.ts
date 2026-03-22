import { Component, OnInit } from '@angular/core';
import { TaskService, Task } from '../../services/task.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks$: Observable<Task[]>;

  constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.getTasks();
  }

  ngOnInit(): void {}

  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
  }

  toggleCompletion(id: number): void {
    this.taskService.toggleTaskCompletion(id);
  }
}
