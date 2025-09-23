import { Component, Input } from '@angular/core';

@Component({
  selector: 'txb-card-list-item',
  standalone: true,
  template: `
    <div class="grid grid-cols-[1fr_auto_auto] items-center gap-3 p-4">
      <div>
        <div class="text-base font-semibold text-text-primary">{{ title }}</div>
        <div class="text-sm text-text-secondary">{{ subtitle }}</div>
      </div>

      <div class="text-right">
        <div class="font-semibold tabular-nums text-text-primary">{{ amount }}</div>
        <div class="text-sm text-text-secondary">{{ rightSubtle }}</div>
      </div>

      <button type="button" aria-label="More" class="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100">
        <i class="pi pi-ellipsis-v text-gray-500"></i>
      </button>
    </div>
  `
})
export class TxbCardListItemComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() amount = '';
  @Input() rightSubtle = '';
}

