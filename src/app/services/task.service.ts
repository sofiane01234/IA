import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks$ = new BehaviorSubject<Task[]>([]);
  private nextId = 1;

  constructor() {
    this.loadTasks();
  }

  getTasks(): Observable<Task[]> {
    return this.tasks$.asObservable();
  }

  addTask(title: string): void {
    const newTask: Task = {
      id: this.nextId++,
      title,
      completed: false,
      createdAt: new Date()
    };
    const currentTasks = this.tasks$.value;
    this.tasks$.next([...currentTasks, newTask]);
    this.saveTasks();
  }

  deleteTask(id: number): void {
    const updatedTasks = this.tasks$.value.filter(task => task.id !== id);
    this.tasks$.next(updatedTasks);
    this.saveTasks();
  }

  toggleTaskCompletion(id: number): void {
    const updatedTasks = this.tasks$.value.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.tasks$.next(updatedTasks);
    this.saveTasks();
  }

  private saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks$.value));
  }

  private loadTasks(): void {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const tasks = JSON.parse(savedTasks);
        this.tasks$.next(tasks);
        if (tasks.length > 0) {
          this.nextId = Math.max(...tasks.map((t: Task) => t.id)) + 1;
        }
      } catch (e) {
        console.log('Error loading tasks from localStorage');
      }
    }
  }
}
