import { CommonModule } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input
} from '@angular/core';

@Component({
  selector: 'txb-transaction-card',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="flex items-center gap-3.5 px-3.5 py-3 bg-surface-0 rounded shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)] w-[360px] sm:w-full"
      [attr.aria-label]="'Transaction at ' + merchantName + ' for ' + amount"
    >
      <!-- Merchant icon -->
      <div
        class="w-[25px] h-[25px] rounded bg-cover bg-center flex-shrink-0"
        role="img"
        [attr.aria-label]="merchantName + ' logo'"
        [style.backgroundImage]="getIconImage()"
      ></div>

      <!-- Details -->
      <div class="flex flex-col gap-1.5 flex-1">
        <time
          class="text-xs text-text-secondary"
          [attr.dateTime]="date"
        >
          {{ date }}
        </time>

        <div class="flex items-start justify-between">
          <div class="text-base font-medium text-text-primary leading-tight max-w-[190px] truncate">
            {{ merchantName }}
          </div>
          <div
            class="text-sm tabular-nums text-text-primary text-right w-[91px]"
            aria-label="Transaction amount"
          >
            {{ amount }}
          </div>
        </div>

        <div class="flex items-start justify-between">
          <div class="text-xs text-text-secondary max-w-[190px] truncate">
            {{ category }}
          </div>
          <div
            class="text-xs tabular-nums text-text-secondary text-right w-[91px]"
            aria-label="Account balance"
          >
            {{ balance }}
          </div>
        </div>
      </div>
    </article>
  `
})
export class TxbTransactionCardComponent {
  @Input() date = '5/1/2023';
  @Input() merchantName = 'Starbucks Rolling Road';
  @Input() amount = '$12.00';
  @Input() category = 'Food & Drink';
  @Input() balance = '$23,456.78';
  @Input() iconUrl = '';

  getIconImage(): string {
    const fromInput = this.iconUrl?.trim();
    if (fromInput) return `url(${fromInput})`;
    const fromTheme = getComputedStyle(document.documentElement).getPropertyValue('--ds-merchant-icon-url').trim();
    return fromTheme ? `url(${fromTheme})` : 'url(/assets/trexis/icons/merchant-generic.png)';
  }
}


