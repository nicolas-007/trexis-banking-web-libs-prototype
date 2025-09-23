import {
  Component,
  OnInit,
  ViewEncapsulation,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
/** TXB primitives/components/patterns */
import {
  TxbPillComponent,
  TxbSectionHeaderComponent,
  TxbCardComponent,
  TxbAccountCardCreditComponent
} from '@trexis/ui-sdk';

// UI may only depend on the business SDK (platform deps hidden inside it)
import {
  AccountsTransactionsApi,
  provideAccountsTransactionsSdk,
} from '@trexis/business-accounts-transactions-sdk';
import type { Account, AccountSection } from '@trexis/platform-data-model-shared-sdk';

@Component({
  selector: 'trexis-accounts-transactions-widget',
  standalone: true,
  encapsulation: ViewEncapsulation.Emulated,
  imports: [
    CommonModule,
    TxbPillComponent,
    TxbSectionHeaderComponent,
    TxbCardComponent,
    TxbAccountCardCreditComponent,
    CurrencyPipe,
  ],
  providers: [
    AccountsTransactionsApi,
    // self-contained: works both standalone and when loaded by the remote
    ...provideAccountsTransactionsSdk({ endpoint: '/graphql' }),
  ],
  templateUrl: './accounts-transactions-widget.component.html',
  styleUrls: ['./widget.styles.css'],
})
export class AccountsTransactionsWidgetComponent implements OnInit {
  private api = inject(AccountsTransactionsApi);

  readonly accounts = signal<Account[]>([]);
  readonly accountSections = signal<AccountSection[]>([]);
  readonly filters = ['All', 'Filter One', 'Filter Two', 'Filter Three'];
  readonly activeFilter = signal(0);
  readonly view = signal<'list' | 'grid'>('list');
  readonly five = [0, 0, 0, 0, 0];
  totalBalance = '$46,456.78';

  ngOnInit() {
    this.load();
  }

  async load() {
    const [accounts, sections] = await Promise.all([
      this.api.listAccounts(),
      this.api.listAccountSections()
    ]);
    this.accounts.set(accounts);
    this.accountSections.set(sections);
  }

  total = computed(() =>
    this.accounts().reduce((s, a) => s + (a.balance ?? 0), 0)
  );

  accountItems = computed(() =>
    this.accounts().map(a => ({
      title: a.name,
      subtitle: `…${a.number}`,
      amount: `${a.balance?.toFixed(2) || '0.00'} ${a.currency || 'USD'}`,
      rightSubtle: 'Available Balance'
    }))
  );

  setFilter(i: number) {
    this.activeFilter.set(i);
  }

  // bridge signal <-> two-way binding in template
  get filterIndex() { return this.activeFilter(); }
  set filterIndex(i: number) { this.activeFilter.set(i); }

  openAccount(account: Account) {
    // placeholder: hook navigation or detail drawer here
    console.debug('[Accounts] More button clicked for account:', account.name, account.number);
  }
  setView(v: 'list' | 'grid') {
    this.view.set(v);
  }
  byId = (_: number, a: Account) => a.id;
  byAccountId = (_: number, account: Account) => account.id;
  byAccountItem = (_: number, item: any) => item.title;
  trackSection = (_: number, section: AccountSection) => section.id;

  private sparkValues: number[] = [
    18, 16, 20, 17, 25, 30, 27, 29, 28, 31, 29, 32,
  ];
  sparkPath(): string {
    const v = this.sparkValues,
      w = 300,
      h = 60,
      min = Math.min(...v),
      max = Math.max(...v),
      span = Math.max(1e-3, max - min);
    const X = (i: number) => (i / (v.length - 1)) * w,
      Y = (val: number) => (1 - (val - min) / span) * (h - 8) + 4;
    let d = `M ${X(0)} ${Y(v[0])}`;
    for (let i = 1; i < v.length; i++) d += ` L ${X(i)} ${Y(v[i])}`;
    return d;
  }
}


// import { CommonModule } from '@angular/common';
// import {
//   Component,
//   EventEmitter,
//   Input,
//   Output,
//   ViewEncapsulation,
//   OnChanges,
//   SimpleChanges,
//   ChangeDetectionStrategy,
//   signal
// } from '@angular/core';

// export interface TxbFilterOption {
//   id: string;
//   label: string;
//   active?: boolean;
// }

// export interface TxbAccountItem {
//   id: number | string;
//   name: string;
//   balance: string; // keeping strings to mirror the React sample (e.g., "$23,456.78")
//   type: string;    // e.g., "Available Balance"
// }

// export interface TxbChartIndicator {
//   id: number;
//   active: boolean;
// }

// @Component({
//   selector: 'txb-account-overview-section',
//   standalone: true,
//   imports: [CommonModule],
//   encapsulation: ViewEncapsulation.None,
//   changeDetection: ChangeDetectionStrategy.OnPush,
//   template: `
//    <section class="w-full bg-surface-50">
//   <!-- Title band -->
//   <header class="bg-gray-100">
//     <h1 class="container mx-auto max-w-[1024px] px-4 h-11 flex items-center justify-center
//                font-semibold text-text-primary text-lg">
//       {{ title }}
//     </h1>
//   </header>

//   <main class="container mx-auto max-w-[1024px] px-4 py-4 space-y-4">
//     <!-- Hero -->
//     <div class="bg-white rounded-lg shadow-sm p-4">
//       <div class="grid gap-4 items-center md:grid-cols-[1fr_260px]">
//         <div>
//           <div class="text-sm text-text-secondary font-medium">{{ heroKicker }}</div>
//           <div class="text-[28px] sm:text-[32px] leading-8 text-text-primary">{{ heroTotal }}</div>
//           <div class="text-xs text-text-secondary">{{ heroTotalLabel }}</div>
//         </div>

//         <div class="grid gap-2">
//           <img class="w-full h-20 sm:h-[72px] object-cover" [src]="chartSrc" [alt]="chartAlt" />
//           <div class="mx-auto flex items-center gap-2">
//             <button
//               *ngFor="let ind of chartIndicators; trackBy: trackIndicator"
//               type="button"
//               class="w-1.5 h-1.5 rounded-[3px] transition-colors"
//               [ngClass]="ind.active ? 'bg-brand-500' : 'border border-solid border-brand-500'"
//               role="tab"
//               [attr.aria-selected]="ind.active"
//               [attr.aria-label]="'Chart view ' + ind.id"
//             ></button>
//           </div>
//         </div>
//       </div>
//     </div>

//     <!-- Filters + view toggle -->
//     <div class="bg-white rounded-lg shadow-sm">
//       <div class="flex flex-wrap items-center gap-2 px-4 py-3">
//         <button
//           *ngFor="let f of filters; trackBy: trackFilter"
//           type="button"
//           (click)="onFilterClick(f.id)"
//           class="inline-flex items-center justify-center gap-2.5 px-3 py-1 rounded-lg border transition-colors"
//           [ngClass]="activeFilter() === f.id
//             ? 'bg-brand-600 border-brand-600 text-white'
//             : 'border-gray-300 text-text-primary bg-transparent'"
//           [attr.aria-pressed]="activeFilter() === f.id"
//         >
//           <span class="text-sm">{{ f.label }}</span>
//         </button>

//         <button
//           type="button"
//           class="ml-auto w-16 h-7 shrink-0
//                  bg-[url('https://c.animaapp.com/1qZOeO6i/img/segmented-control@2x.png')] bg-[length:100%_100%]"
//           aria-label="View options"
//         ></button>
//       </div>
//     </div>

//     <!-- Accounts list -->
//     <div class="grid gap-2">
//       <article
//         *ngFor="let a of accounts; trackBy: trackAccount"
//         class="bg-white rounded-lg shadow-sm p-3 flex items-start sm:items-center justify-between"
//       >
//         <h3 class="text-sm text-text-primary pr-3">{{ a.name }}</h3>

//         <div class="text-right min-w-[180px]">
//           <div class="text-base text-text-primary whitespace-nowrap">{{ a.balance }}</div>
//           <div class="text-xs text-text-secondary">{{ a.type }}</div>
//         </div>
//       </article>
//     </div>
//   </main>
// </section>

//   `
// })
// export class AccountsTransactionsWidgetComponent implements OnChanges {
//   /** Title in the header strip */
//   @Input() title = 'Accounts';

//   /** Filters row data (defaults mirror React) */
//   @Input() filters: TxbFilterOption[] = [
//     { id: 'all',         label: 'All',         active: true },
//     { id: 'filter-one',  label: 'Filter One',  active: false },
//     { id: 'filter-two',  label: 'Filter Two',  active: false },
//     { id: 'filter-three',label: 'Filter Three',active: false }
//   ];

//   /** Accounts list data (defaults mirror React) */
//   @Input() accounts: TxbAccountItem[] = [
//     { id: 1, name: 'Joint Checking ...9534', balance: '$23,456.78', type: 'Available Balance' },
//     { id: 2, name: 'Joint Checking ...9534', balance: '$23,456.78', type: 'Available Balance' },
//     { id: 3, name: 'Joint Checking ...9534', balance: '$23,456.78', type: 'Available Balance' },
//     { id: 4, name: 'Joint Checking ...9534', balance: '$23,456.78', type: 'Available Balance' },
//     { id: 5, name: 'Joint Checking ...9534', balance: '$23,456.78', type: 'Available Balance' }
//   ];

//   /** Chart indicators (static sample, clickable behavior not defined in React) */
//   @Input() chartIndicators: TxbChartIndicator[] = [
//     { id: 1, active: true },
//     { id: 2, active: false },
//     { id: 3, active: false },
//     { id: 4, active: false }
//   ];

//   /** Hero content */
//   @Input() heroKicker = 'Bank Accounts (6)';
//   @Input() heroTotal = '$1,046,913.56';
//   @Input() heroTotalLabel = 'Available Balance';
//   @Input() chartSrc = 'https://c.animaapp.com/1qZOeO6i/img/chart.svg';
//   @Input() chartAlt = 'Account balance chart showing financial trends';

//   /** Emits when user selects a different filter */
//   @Output() filterChange = new EventEmitter<string>();

//   /** Current active filter id (mirrors React state) */
//   activeFilter = signal<string>(this.findInitialActiveFilter());

//   ngOnChanges(changes: SimpleChanges): void {
//     if (changes['filters'] && Array.isArray(this.filters) && this.filters.length) {
//       const id = this.findInitialActiveFilter();
//       this.activeFilter.set(id);
//     }
//   }

//   onFilterClick(id: string): void {
//     this.activeFilter.set(id);
//     this.filterChange.emit(id);
//   }

//   trackFilter = (_: number, f: TxbFilterOption) => f.id;
//   trackAccount = (_: number, a: TxbAccountItem) => a.id;
//   trackIndicator = (_: number, i: TxbChartIndicator) => i.id;

//   /** Places each dot like the React inline style: calc(50% - <px>) */
//   indicatorLeft(id: number): string {
//     const px = 43 - (id - 1) * 16; // 1->43, 2->27, 3->11, 4->-5
//     return `calc(50% - ${px}px)`;
//   }

//   private findInitialActiveFilter(): string {
//     const active = this.filters?.find(f => f.active)?.id;
//     return active ?? (this.filters?.[0]?.id ?? 'all');
//   }
// }
