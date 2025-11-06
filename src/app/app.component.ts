import { Component } from '@angular/core';
import { Cards } from './components/cards/cards.component';

@Component({
  selector: 'app-root',
  imports: [Cards],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'cards-signal-store';
}
