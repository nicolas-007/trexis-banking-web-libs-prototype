import { CommonModule } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  NgModule
} from '@angular/core';

@Component({
  selector: 'txb-app-shell',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-surface-50 flex flex-col">
      <!-- Header -->
      <header class="top-0 z-30 bg-surface-0 border-b border-gray-200">
        <ng-content select="[txbShellHeader]"></ng-content>
      </header>

      <!-- Body -->
      <div class="flex-1 min-h-0 grid" [style.gridTemplateColumns]="'var(--sb-w, 96px) 1fr'">
        <!-- Sidebar -->
        <aside class="bg-surface-0 border-r border-gray-200 min-h-full">
          <ng-content select="[txbShellSidebar]"></ng-content>
        </aside>

        <!-- Main -->
        <main>
          <div class="w-[min(100%-32px,1080px)] mx-auto my-4">
            <ng-content select="[txbShellMain]"></ng-content>
          </div>
        </main>
      </div>
    </div>
  `
})
export class TxbAppShellComponent {}
