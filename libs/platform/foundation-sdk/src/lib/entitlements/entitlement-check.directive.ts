import {
  ChangeDetectorRef,
  Directive,
  Input,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  inject,
} from '@angular/core';
import { Subscription, startWith } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { EntitlementsFacade } from './entitlements.facade';

/**
 * Structural directive that shows/hides content based on entitlement expression(s).
 *
 * Usage:
 *   <button *trexEntitlement="'ACCOUNTS.read.CHECKING.1234'">View</button>
 *   <div *trexEntitlement="expr; else noAccess">...</div>
 *   <ng-template #noAccess>Not allowed</ng-template>
 */
@Directive({
  selector: '[trexEntitlement]',
  standalone: true,
})
export class TrexEntitlementDirective implements OnDestroy {
  private readonly facade = inject(EntitlementsFacade);
  private readonly tpl = inject(TemplateRef<unknown>);
  private readonly vcr = inject(ViewContainerRef);
  private readonly cd = inject(ChangeDetectorRef);

  private elseTpl: TemplateRef<unknown> | null = null;
  private expr = '';
  private sub?: Subscription;

  @Input()
  set trexEntitlement(value: string | null | undefined) {
    this.expr = (value ?? '').trim();
    this.rebind();
  }

  @Input()
  set trexEntitlementElse(tpl: TemplateRef<unknown> | null) {
    this.elseTpl = tpl;
    this.render(false); // will re-render on next entitlement push as well
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private rebind(): void {
    this.sub?.unsubscribe();
    // re-render whenever the entitlement list changes
    this.sub = toObservable(this.facade.entitlements)
      .pipe(startWith(null))
      .subscribe(() => this.evaluateAndRender());
  }

  private async evaluateAndRender(): Promise<void> {
    const allowed = this.expr ? await this.facade.has(this.expr) : true;
    this.render(allowed);
  }

  private render(allowed: boolean): void {
    this.vcr.clear();
    if (allowed) {
      this.vcr.createEmbeddedView(this.tpl);
    } else if (this.elseTpl) {
      this.vcr.createEmbeddedView(this.elseTpl);
    }
    this.cd.markForCheck();
  }
}


