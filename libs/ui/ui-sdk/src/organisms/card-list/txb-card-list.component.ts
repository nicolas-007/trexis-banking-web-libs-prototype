import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TxbCardComponent } from '../../molecules/card/txb-card.component';
import { TxbCardListItemComponent } from '../../molecules/card-list-item/txb-card-list-item.component';

@Component({
  selector: 'txb-card-list',
  standalone: true,
  imports: [CommonModule, TxbCardComponent, TxbCardListItemComponent],
  template: `
    <div class="grid gap-3">
      <txb-card *ngFor="let item of items" class="hover:shadow-md">
        <txb-card-list-item
          [title]="item.title"
          [subtitle]="item.subtitle"
          [amount]="item.amount"
          [rightSubtle]="item.rightSubtle" />
      </txb-card>
    </div>
  `
})
export class TxbCardListComponent {
  @Input() items: Array<{ title: string; subtitle: string; amount: string; rightSubtle: string }> = [];
}
