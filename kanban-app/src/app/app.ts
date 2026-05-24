import { Component } from '@angular/core';
import { KanbanBoard } from './components/kanban-board/kanban-board';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [KanbanBoard, MatCardModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}