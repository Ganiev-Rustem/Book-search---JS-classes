import { DivComponent } from '../../common/div-components';
import { Card } from '../../components/card/card';

import './card-list.css';

export class CardList extends DivComponent {
  constructor(appState, parentState) {
    super();
    this.appState = appState;
    this.parentState = parentState;
  }

  render() {
    if (this.parentState.loading) {
      this.el.innerHTML = `<div class="card__list_loader">Загрузка...</div>`;
      return this.el;
    }

    const cardGrid = document.createElement('div');
    cardGrid.classList.add('card__grid');
    this.el.append(cardGrid);
    for (const card of this.parentState.list) {
      cardGrid.append(new Card(this.appState, card).render());
    }

    return this.el;
  }
}
