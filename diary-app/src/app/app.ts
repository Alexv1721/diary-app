import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { Body } from './features/body/body';
import { ViewDiary } from './features/view-diary/view-diary';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Body,ViewDiary],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('diary-app');
}
