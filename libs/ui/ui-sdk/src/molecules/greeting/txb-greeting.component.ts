import { CommonModule, DOCUMENT } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input,
  inject,
  HostBinding
} from '@angular/core';

/**
 * - Tailwind utilities + DS CSS vars (no .txb- classes).
 * - Uses CSS variables so brand themes (Trexis/Zifi) flow automatically.
 * - Layout is responsive: full-width container with a max width on larger breakpoints.
 */
@Component({
  selector: 'txb-greeting',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="relative w-[390px] h-[126px] sm:w-full sm:h-auto sm:max-w-none
             bg-brand-600 text-text-inverse shadow-sm
             p-3 sm:p-4 md:p-5 lg:p-6
             block mx-auto sm:mx-0"
      role="banner"
      aria-label="User greeting section"
      [class]="containerClass"
    >
      <!-- Mobile layout: stacked with logo at bottom right -->
      <div class="sm:hidden relative h-full">
        <!-- Text block -->
        <div class="flex flex-col justify-start">
          <header class="text-xl tracking-[-0.03em] leading-tight">
            <span class="font-medium">Good morning,</span>
          </header>

          <h1 class="mt-1 text-xl font-extralight tracking-[-0.03em] leading-tight">
            {{ name }}
          </h1>

          <p class="mt-2 text-xs text-white/70 leading-tight">
            Last login: {{ lastLogin }}
          </p>
        </div>

        <!-- Logo positioned at bottom right -->
        <div class="absolute bottom-3 right-3">
          <img
            class="w-24 h-auto object-contain"
            [alt]="chartAlt"
            [src]="themeChartSrc"
            role="img"
          />
        </div>
      </div>

      <!-- Desktop layout: side by side -->
      <div class="hidden sm:flex sm:items-start sm:justify-between gap-4 md:gap-6">
        <!-- Text block -->
        <div class="flex-1 min-w-0">
          <header class="text-xl md:text-2xl lg:text-3xl
                         tracking-[-0.03em] leading-[1.2]">
            <span class="font-medium">Good morning,</span>
          </header>

          <h1 class="mt-1 text-xl md:text-2xl lg:text-3xl
                     font-extralight tracking-[-0.03em] leading-[1.2]
                     truncate">
            {{ name }}
          </h1>

          <p class="mt-2 text-xs md:text-sm
                    text-white/70 leading-relaxed">
            Last login: {{ lastLogin }}
          </p>
        </div>

        <!-- Decorative chart -->
        <div class="flex-shrink-0 self-start">
          <img
            class="w-16 md:w-20 lg:w-32 xl:w-40 2xl:w-48 h-auto
                   object-contain max-h-16 md:max-h-20 lg:max-h-24 xl:max-h-28"
            [alt]="chartAlt"
            [src]="themeChartSrc"
            role="img"
          />
        </div>
      </div>
    </section>
  `
})
export class TxbGreetingComponent {
  private document = inject(DOCUMENT);

  @HostBinding('class') hostClass = 'block w-full';

  /** User's display name */
  @Input() name = 'Nicolas';

  /** Last login text (already formatted) */
  @Input() lastLogin = 'Aug, 21, 2025 11:02 A.M EST';

  /** Decorative chart image (right side) */
  @Input() chartSrc?: string;
  @Input() chartAlt = 'Dashboard analytics chart';

  /** Optional extra classes for the outer section */
  @Input() containerClass = '';

  /** Get theme-provided chart image */
  get themeChartSrc(): string {
    if (this.chartSrc) return this.chartSrc;

    const themeUrl = this.getThemeAsset('--ds-greeting-chart-url');
    if (themeUrl) {
      // If it's a data URL (starts with 'url("data:'), extract the actual URL
      if (themeUrl.startsWith('url("data:')) {
        return themeUrl.slice(5, -2); // Remove 'url("' and '")'
      }
      return themeUrl;
    }

    return '/assets/trexis/icons/trexis_small.png';
  }

  private getThemeAsset(varName: string): string {
    return getComputedStyle(this.document.documentElement).getPropertyValue(varName).trim();
  }
}
