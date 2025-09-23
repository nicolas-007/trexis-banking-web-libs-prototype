// import { CommonModule } from '@angular/common';
// import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

// @Component({
//   selector: 'txb-account-card-credit',
//   standalone: true,
//   imports: [CommonModule],
//   encapsulation: ViewEncapsulation.None,
//   template: `
//     <article
//       class="flex flex-col items-end gap-2.5 px-3.5 py-2.5 bg-surface-0 rounded-lg shadow-sm w-full transition-shadow hover:shadow-md"
//       role="region"
//       [attr.aria-label]="ariaLabel || 'Account card'"
//     >
//       <!-- Header: title (+ optional subtitle) + kebab -->
//       <header class="flex flex-col items-end gap-1.5 w-full">
//         <div class="flex items-center justify-between w-full">
//           <div class="inline-flex items-center gap-2">
//             <!-- Signal bars (theme-aware via currentColor) -->
//             <div *ngIf="showSignal"
//                  class="relative w-5 h-[17.5px] text-brand-600"
//                  role="img" aria-label="Signal strength">
//               <div class="absolute inset-0 grid grid-cols-8 gap-[1px] items-end">
//                 <div *ngFor="let h of barHeights; index as i"
//                      class="bg-current rounded-[2px]"
//                      [style.height.%]="h"></div>
//               </div>
//             </div>

//             <div class="flex flex-col">
//               <h2 class="text-base font-semibold text-text-primary leading-tight">
//                 {{ cardName }}
//               </h2>
//               <div *ngIf="subtitle" class="text-sm text-text-secondary leading-tight">
//                 {{ subtitle }}
//               </div>
//             </div>
//           </div>

//           <button type="button"
//                   class="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100
//                          focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 transition-colors"
//                   aria-label="More options"
//                   (click)="more.emit()">
//             <i class="pi pi-ellipsis-v text-gray-500"></i>
//           </button>
//         </div>

//         <!-- Right-aligned primary amount -->
//         <div class="w-full flex items-center justify-between gap-3">
//           <div class="relative w-[70px] h-11 rounded overflow-hidden bg-gray-100"
//                role="img" [attr.aria-label]="cardVisualAlt">
//             <img *ngIf="cardVisualUrl"
//                  [src]="cardVisualUrl"
//                  [alt]="cardVisualAlt"
//                  class="absolute inset-0 w-full h-full object-cover" />
//             <div class="absolute bottom-0 right-0 w-3.5 h-1.5 bg-brand-500 rounded-sm"></div>
//           </div>

//           <div class="text-right">
//             <div class="font-semibold tabular-nums text-text-primary">
//               {{ currentBalance }}
//             </div>
//             <div class="text-sm text-text-secondary">{{ currentBalanceLabel }}</div>
//           </div>
//         </div>
//       </header>

//       <!-- Stats row -->
//       <section *ngIf="rewardPoints || secondaryAmount"
//                class="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
//         <div *ngIf="rewardPoints" class="inline-flex items-start gap-1">
//           <span class="text-sm text-text-primary">{{ rewardPoints }}</span>
//           <span class="text-sm text-text-secondary">Reward Points</span>
//         </div>

//         <div *ngIf="secondaryAmount" class="inline-flex items-start gap-1">
//           <span class="text-sm text-text-primary">{{ secondaryAmount }}</span>
//           <span class="text-sm text-text-secondary">{{ secondaryLabel }}</span>
//         </div>
//       </section>

//       <!-- Optional message strip -->
//       <div *ngIf="showMessage && message"
//            class="flex items-center gap-1.5 px-2.5 py-2 w-full rounded border"
//            role="alert"
//            [ngStyle]="{
//              borderColor: 'var(--ds-accent-500, #009FB7)',
//              background: 'color-mix(in srgb, var(--ds-accent-500, #009FB7) 14%, transparent)'
//            }">
//         <svg class="w-[15px] h-[15px] text-text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
//           <path d="M12 2.25l2.708 5.486 6.06.88-4.384 4.272 1.036 6.04L12 16.982 6.58 18.928l1.036-6.04L3.232 8.616l6.06-.88L12 2.25z"/>
//         </svg>
//         <p class="flex-1 text-xs text-text-primary">{{ message }}</p>
//       </div>
//     </article>
//   `
// })
// export class TxbAccountCardCreditComponent {
//   /** Accessibility label for the card */
//   @Input() ariaLabel?: string;

//   /** Title row */
//   @Input() cardName = 'Business Platinum …1123';
//   @Input() subtitle?: string;

//   /** Right column (primary) */
//   @Input() currentBalance = '$23,456.78';
//   @Input() currentBalanceLabel = 'Current Balance';

//   /** Stats row */
//   @Input() rewardPoints = '1,234';
//   @Input() secondaryAmount = '$23,456.78';
//   @Input() secondaryLabel = 'Available Credit';

//   /** Message strip */
//   @Input() showMessage = false;
//   @Input() message = '';

//   /** Small visual on the left */
//   @Input() cardVisualUrl?: string;
//   @Input() cardVisualAlt = 'Account card';

//   /** Show/hide signal bars */
//   @Input() showSignal = true;

//   /** Kebab button */
//   @Output() more = new EventEmitter<void>();

//   /** 8 bar heights as percentages */
//   barHeights = [74, 55, 36, 16, 16, 36, 55, 74];
// }


import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Input, Output, EventEmitter, ViewEncapsulation, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'txb-account-card-credit',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <article
      class="flex w-full items-start"
      role="region"
      [attr.aria-label]="ariaLabel || 'Credit card account information'"
    >
      <!-- Left brand rail -->
      <div class="self-stretch w-1 bg-accent-500 rounded-l"></div>

      <!-- Card body -->
      <div class="flex flex-col items-end gap-2.5 px-3.5 py-2.5 flex-1 bg-surface-0 rounded-r shadow-sm">
        <div class="flex flex-col items-end gap-1.5 w-full">
         <!-- Header row -->
         <header class="flex items-center justify-between w-full">
           <div class="inline-flex items-center gap-1.5">
             <img
               *ngIf="showSignal"
               class="w-2.5 h-[17.5px]"
               alt="Credit card icon"
               [src]="themeSignalIconUrl"
             />
             <div class="flex items-center gap-1">
               <h2 class="text-sm font-medium text-text-primary leading-5">
                 {{ cardName }} {{ subtitle }}
               </h2>
             </div>
           </div>

           <p-button
             icon="pi pi-ellipsis-h"
             [rounded]="true"
             [text]="true"
             styleClass="text-accent-500 hover:text-accent-600"
             ariaLabel="More options"
             (onClick)="more.emit()"
           />
          </header>

          <!-- Card visual + current balance (credit cards only) / Balance only (other accounts) -->
          <div class="flex items-end justify-between w-full">
            <div
              *ngIf="accountType === 'CREDIT_CARD'"
              class="relative w-[70px] h-11 bg-cover bg-center rounded"
              role="img"
              [attr.aria-label]="cardVisualAlt"
              [style.background-image]="getBackgroundImageUrl()"
            >
               <div class="absolute top-9 left-[53px] w-3.5 h-1.5 bg-accent-500"></div>
            </div>

            <div class="inline-flex flex-col items-end gap-0.5"
                 [class.w-full]="accountType !== 'CREDIT_CARD'"
                 [class.text-right]="accountType !== 'CREDIT_CARD'">
              <div
                class="text-lg font-medium text-text-primary"
                aria-label="Current balance amount"
              >
                {{ currentBalance }}
              </div>
               <div class="text-xs text-text-secondary leading-4">
                 {{ currentBalanceLabel }}
               </div>
            </div>
          </div>
        </div>

        <!-- Reward points / Secondary amount (credit cards only) -->
        <div *ngIf="accountType === 'CREDIT_CARD' && (rewardPoints || secondaryAmount)" class="flex items-start justify-between w-full">
          <div *ngIf="rewardPoints" class="inline-flex items-start gap-0.5">
            <div class="text-xs text-text-primary leading-4" aria-label="Reward points amount">
              {{ rewardPoints }}
            </div>
            <div class="text-xs text-text-secondary leading-4">
              Reward Points
            </div>
          </div>

          <div *ngIf="secondaryAmount" class="inline-flex items-start gap-0.5">
            <div class="text-xs text-text-primary leading-4" aria-label="Secondary amount">
              {{ secondaryAmount }}
            </div>
            <div class="text-xs text-text-secondary leading-4">
              {{ secondaryLabel }}
            </div>
          </div>

          <!-- Backward compatibility with availableCredit -->
          <div *ngIf="!secondaryAmount && availableCredit" class="inline-flex items-start gap-0.5">
            <div class="text-xs text-text-primary leading-4" aria-label="Available credit amount">
              {{ availableCredit }}
            </div>
            <div class="text-xs text-text-secondary leading-4">
              Available Credit
            </div>
          </div>
        </div>

        <!-- Info message (credit cards only) -->
        <div
          *ngIf="accountType === 'CREDIT_CARD' && showMessage && message"
          class="flex items-center gap-1.5 px-2.5 py-2 w-full rounded border"
          role="alert"
          aria-live="polite"
          [ngStyle]="{
            borderColor: 'var(--ds-accent-500, #009FB7)',
            background: 'color-mix(in srgb, var(--ds-accent-500, #009FB7) 14%, transparent)'
          }"
        >
          <i class="pi pi-star w-[15px] h-[15px] text-accent-500" aria-hidden="true"></i>
          <p class="flex-1 text-xs text-text-primary">
            {{ message }}
          </p>
        </div>
      </div>
    </article>
  `
})
export class TxbAccountCardCreditComponent {
  private document = inject(DOCUMENT);
  /** Accessibility label for the card */
  @Input() ariaLabel?: string;

  /** Title row */
  @Input() cardName = 'Business Platinum ...1123';
  @Input() subtitle?: string;
  @Input() accountType: 'CHECKING' | 'SAVINGS' | 'CREDIT_CARD' | 'LOAN' | 'INVESTMENT' = 'CREDIT_CARD';

  /** Right column (primary) */
  @Input() currentBalance = '$23,456.78';
  @Input() currentBalanceLabel = 'Current Balance';

  /** Stats row */
  @Input() rewardPoints = '1,234';
  @Input() secondaryAmount = '$23,456.78';
  @Input() secondaryLabel = 'Available Credit';
  @Input() availableCredit = '$23,456.78'; // Keep for backward compatibility

  /** Message strip */
  @Input() showMessage = true;
  @Input() message = 'This is a sample message';

  /** Small visual on the left */
  @Input() cardVisualUrl?: string;
  @Input() cardVisualAlt = 'Credit card visual';

  /** Show/hide signal bars */
  @Input() showSignal = true;

  /** Decorative / assets */
  @Input() signalIconUrl?: string;

  /** Kebab button */
  @Output() more = new EventEmitter<void>();

  /** Get theme-provided asset URLs */
  get themeCardVisualUrl(): string {
    return this.cardVisualUrl || this.getThemeAsset('--ds-card-visual-url') || '/assets/trexis/icons/card-visual.png';
  }

  get themeSignalIconUrl(): string {
    return this.signalIconUrl || this.getThemeAsset('--ds-signal-icon-url') || '/assets/trexis/icons/signal-icon.png';
  }


  private getThemeAsset(varName: string): string {
    return getComputedStyle(this.document.documentElement).getPropertyValue(varName).trim();
  }

  getBackgroundImageUrl(): string {
    const url = this.themeCardVisualUrl;
    // If it's already a data URL (starts with 'url("data:'), use as-is
    if (url.startsWith('url(')) {
      return url;
    }
    // Otherwise, wrap in url()
    return `url(${url})`;
  }
}
