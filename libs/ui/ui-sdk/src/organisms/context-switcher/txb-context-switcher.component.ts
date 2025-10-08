import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';
import { Component, ViewEncapsulation, ChangeDetectionStrategy, EventEmitter, Input, Output } from '@angular/core';
import { TxbWorkspaceOptionCardComponent } from '../../molecules/workspace-option-card/txb-workspace-option-card.component';

export interface WorkspaceOption {
  id: string;
  title: string;
  accountCount: number;
  totalAmount: string;
}

@Component({
  selector: 'txb-context-switcher',
  standalone: true,
  imports: [CommonModule, SkeletonModule, TxbWorkspaceOptionCardComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="inline-flex flex-col items-start relative shadow-lg" role="menu" aria-label="Account context menu">
      <section class="flex items-start gap-4 p-4 self-stretch w-full bg-neutral-100 rounded-b-lg flex-col relative">
        <div class="flex items-start gap-3 self-stretch w-full flex-col relative">
          <h2 class="text-xs font-normal text-gray-900 whitespace-nowrap">Please select a workspace:</h2>

          <div class="flex flex-col items-start gap-2.5 relative self-stretch w-full" role="group" aria-label="Account options">
            <!-- Loading skeleton state -->
            <ng-container *ngIf="loading; else optionsList">
              <div class="rounded border border-surface-200 p-4 bg-surface-0">
                <div class="flex items-center mb-3">
                  <p-skeleton shape="circle" size="3rem" styleClass="mr-3"></p-skeleton>
                  <div class="flex-1">
                    <p-skeleton width="12rem" styleClass="mb-2"></p-skeleton>
                    <p-skeleton width="8rem"></p-skeleton>
                  </div>
                </div>
                <div class="flex items-center">
                  <p-skeleton shape="circle" size="3rem" styleClass="mr-3"></p-skeleton>
                  <div class="flex-1">
                    <p-skeleton width="10rem" styleClass="mb-2"></p-skeleton>
                    <p-skeleton width="6rem"></p-skeleton>
                  </div>
                </div>
              </div>
            </ng-container>
            <ng-template #optionsList>
              <txb-workspace-option-card
                *ngFor="let opt of options; trackBy: trackById"
                class="self-stretch w-full"
                [id]="opt.id"
                [title]="opt.title"
                [accountCount]="opt.accountCount"
                [totalAmount]="opt.totalAmount"
                [active]="opt.id === selectedId"
                (select)="onSelectId($event)">
              </txb-workspace-option-card>
            </ng-template>
          </div>
        </div>

        <!-- Configure Button -->
        <div
          class="relative self-stretch font-bold text-brand-600 text-xs text-center cursor-pointer hover:text-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 transition-colors tracking-wide"
          (click)="configure.emit()"
          role="menuitem"
          aria-label="Configure account settings">
          Configure
        </div>
      </section>
    </nav>
  `
})
export class TxbContextSwitcherComponent {
  @Input() options: WorkspaceOption[] = [
    { id: 'personal', title: 'Personal',  accountCount: 2, totalAmount: '$98,765.22' },
    { id: 'business', title: 'Business',  accountCount: 2, totalAmount: '$123,456.11' }
  ];

  @Input() selectedId: string | null = null;
  @Input() headerTitle = 'All Accounts';
  @Input() headerSubline = '3 Accounts - $222,221.33';
  @Input() loading = false;

  @Output() selectedChange = new EventEmitter<string>();
  @Output() configure = new EventEmitter<void>();

  onSelectId(id: string) {
    this.selectedId = id;
    this.selectedChange.emit(id);
  }

  trackById = (_: number, o: WorkspaceOption) => o.id;
}


