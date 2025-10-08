import { CommonModule } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input,
} from '@angular/core';
import { TxbGreetingComponent } from '../../molecules/greeting/txb-greeting.component';

@Component({
  selector: 'txb-app-shell',
  standalone: true,
  imports: [CommonModule, TxbGreetingComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-surface-50 flex flex-col">
      <!-- Header -->
      <header class="top-0 z-30 bg-surface-0 border-b border-gray-200">
        <ng-content select="[txbShellHeader]"></ng-content>
      </header>

      <!-- Body -->
      <div class="flex-1 min-h-0 flex lg:grid lg:grid-cols-[80px_1fr]">
        <!-- Sidebar - hidden on mobile, visible on large screens -->
        <aside class="hidden lg:block bg-surface-50 border-r border-gray-200 min-h-full">
          <ng-content select="[txbShellSidebar]"></ng-content>
        </aside>

        <!-- Main (toggle layout with classes) -->
        <main [ngClass]="workspaceMode ? 'flex-1 w-full flex items-center justify-center' : 'flex-1 w-full lg:w-auto'">
          <!-- Greeting only when not in workspace mode -->
          <txb-greeting
            *ngIf="showGreeting && !workspaceMode"
            [name]="greetingName"
            [lastLogin]="greetingLastLogin"
            [chartSrc]="greetingChartSrc"
            containerClass="w-full max-w-md"
          />
          <div [ngClass]="workspaceMode
              ? 'w-full max-w-[640px] mx-auto px-4 py-8'
              : 'w-full max-w-full sm:max-w-full md:max-w-full lg:max-w-[1024px] mx-auto relative bg-surface-50 shadow-none lg:shadow-[0px_2px_5px_0px_rgba(0,0,0,0.15)]'">
            <ng-content select="[txbShellMain]"></ng-content>
            <ng-content></ng-content>
          </div>
        </main>
      </div>
    </div>





  `
})
export class TxbAppShellComponent {
  /** Show/hide greeting card */
  @Input() showGreeting = true;

  /** Full-screen centered canvas without shadow (used for /workspaces) */
  @Input() workspaceMode = false;

  /** Optional greeting inputs (host can fill them) */
  @Input() greetingName = '';
  @Input() greetingLastLogin = '';
  @Input() greetingChartSrc = '';

}


