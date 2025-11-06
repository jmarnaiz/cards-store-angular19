import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Card } from '../interfaces/card.interface';

@Injectable({
  providedIn: 'root',
})
export class CardsService {
  private readonly YUGIOH_URL = 'https://db.ygoprodeck.com/api/v7/cardinfo.php';
  private _http = inject(HttpClient);

  loadCards(page: number = 0) {
    const params = {
      params: new HttpParams().set('num', 10).set('offset', page * 10),
      // .set('sort', 'new'),
    };
    return this._http.get<Card[]>(this.YUGIOH_URL, params);
  }
}
