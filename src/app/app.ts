import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MainNavigationComponent} from './presentation/layout/main-navigation.component';

@Component({
  imports: [RouterOutlet, MainNavigationComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('mi-app');
}
