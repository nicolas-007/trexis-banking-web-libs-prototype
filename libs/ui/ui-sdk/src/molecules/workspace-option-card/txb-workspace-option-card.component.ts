import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'txb-workspace-option-card',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-start w-full">
      <!-- Brand accent rail -->
      <div class="self-stretch w-1 bg-brand-500 rounded-l-lg" aria-hidden="true"></div>

      <!-- Card body (clickable) -->
      <div
        class="flex flex-col items-start justify-center gap-0.5 px-4 py-3 flex-1 bg-white rounded-r-lg shadow-sm
               cursor-pointer hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2
               transition-all border border-l-0 border-gray-200"
        role="menuitem"
        [attr.aria-current]="active ? 'true' : null"
        [attr.aria-label]="'Switch to ' + title + ' account with ' + accountCount + ' accounts totaling ' + totalAmount"
        (click)="select.emit(id)"
        (keydown.enter)="select.emit(id)"
        (keydown.space)="select.emit(id)"
        tabindex="0"
      >
        <div class="text-sm font-medium text-text-primary">{{ title }}</div>
        <p class="text-xs text-text-secondary">{{ accountCount }} Accounts - {{ totalAmount }}</p>
      </div>
    </div>
  `
})
export class TxbWorkspaceOptionCardComponent {
  @Input() id!: string;
  @Input() title!: string;
  @Input() accountCount!: number;
  @Input() totalAmount!: string;
  @Input() active = false;

  @Output() select = new EventEmitter<string>();
}


