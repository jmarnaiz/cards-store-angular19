import { computed, inject } from '@angular/core';
import { Card } from '../interfaces/card.interface';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withProps,
  withState,
} from '@ngrx/signals';
import { CardsService } from '../services/cards';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { map, pipe, switchMap, tap } from 'rxjs';

type CardState = {
  cards: Card[];
  state: 'Loading' | 'Loaded' | 'Error';
  filter: { query: string; page: number };
};

const initialState: CardState = {
  cards: [],
  state: 'Loading',
  filter: { query: '', page: 1 },
};

export const CardsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withProps(() => ({
    cardsService: inject(CardsService),
  })),
  withComputed(({ cards }) => ({
    cardList: computed(() => cards()),
    cardCount: computed(() => cards().length),
    spellCards: computed(
      () => cards().filter((card) => card.type === 'Spell Card').length
    ),
  })),
  withMethods(({ cardsService, ...store }) => ({
    // Esto genera un observable
    // Si hago store.loadPage(1), 1 es number y rxMethod<number>
    loadCardPage: rxMethod<number>(
      pipe(
        tap(() => patchState(store, { state: 'Loading' })),
        switchMap((page) =>
          cardsService.loadCards(page).pipe(
            map((response: any) => response.data), // Lo ideal es mappers
            // También se podría mapear en el servicio directamente
            tapResponse({
              next: (cards: Card[]) => {
                console.log('cards: ', cards);

                patchState(store, { state: 'Loaded', cards });
              },
              error: console.error,
            })
          )
        )
      )
    ),
  })),
  withHooks({
    onInit(store) {
      store.loadCardPage(0);
    },
  })
);
