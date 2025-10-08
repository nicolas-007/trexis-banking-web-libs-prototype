import { CommonModule } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input
} from '@angular/core';

@Component({
  selector: 'txb-account-summary-card',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <article
      class="relative w-full"
      role="region"
      [attr.aria-label]="ariaLabel"
      [attr.data-model-id]="'6907:3486'"
    >
      <!-- Background panel (keeps the original 116px height) -->
      <div class="w-full h-[116px] bg-surface-0 rounded shadow-sm"></div>

      <!-- Content overlay -->
      <div class="absolute top-5 left-4 inline-flex flex-col items-start gap-1.5">
        <p class="text-xs text-text-secondary">
          {{ availableLabel }}
        </p>

        <p class="text-[32px] leading-8 text-text-primary">
          {{ availableBalance }}
        </p>

        <p class="text-xs text-text-secondary">
          {{ currentPrefix }} {{ currentBalance }}
        </p>
      </div>
    </article>
  `
})
export class TxbAccountSummaryCardComponent {
  /** A11y */
  @Input() ariaLabel = 'Account Summary';

  /** Labels (brand/UI copy can be overridden) */
  @Input() availableLabel = 'Available Balance';
  @Input() currentPrefix = 'Current Balance =';

  /** Values */
  @Input() availableBalance = '$23,456.78';
  @Input() currentBalance = '$23,789.01';
}


