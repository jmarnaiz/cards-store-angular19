import { Component, effect, inject, signal } from '@angular/core';
import { CardsStore } from '../../store/cards.store';

@Component({
  selector: 'app-cards',
  imports: [],
  templateUrl: 'cards.component.html',
})
export class Cards {
  readonly store = inject(CardsStore);
  page = signal(0);

  nextPageEffect = effect(() => {
    // Cuando cambie la señal this.page(), se
    // activará este efecto
    this.store.loadCardPage(this.page());
    // No es lo más aconsejable, es mejor
    // hacer la actualización debajo, pero
    // lo he hecho por carácter didáctico
  });

  nextPage() {
    this.page.update((page) => ++page);
    // this.store.loadCardPage(this.page());
  }
}
