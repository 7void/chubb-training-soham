import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Scorescard } from './scorescard/scorescard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Scorescard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('proj3');
}
