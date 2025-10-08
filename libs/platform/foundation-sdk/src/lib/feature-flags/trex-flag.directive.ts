import {
  ChangeDetectorRef,
  Directive,
  Input,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  effect,
  computed,
  inject
} from '@angular/core';
import { FeatureFlagsFacade } from './feature-flags.facade';

type Mode = 'all' | 'any';

/**
 * Structural directive to show/hide content based on feature flags.
 *
 * Examples:
 *  <div *trexFlag="'manage-accounts'">...</div>
 *  <div *trexFlag="['a','b']; mode: 'any'">...</div>
 *  <div *trexFlag="'!beta'">...</div>
 *  <div *trexFlag="'payments'; else offTpl">...</div>
 *  <ng-template #offTpl>Feature disabled</ng-template>
 */
@Directive({
  selector: '[trexFlag]',
  standalone: true
})
export class TrexFlagDirective implements OnDestroy {
  private readonly facade = inject(FeatureFlagsFacade);
  private readonly tpl = inject(TemplateRef<unknown>);
  private readonly vcr = inject(ViewContainerRef);
  private readonly cd = inject(ChangeDetectorRef);

  private keys: string[] = [];
  private mode: Mode = 'all';
  private elseTpl: TemplateRef<unknown> | null = null;
  private stop?: () => void;

  @Input()
  set trexFlag(value: string | string[]) {
    const arr = Array.isArray(value) ? value : [value];
    this.keys = arr.map(v => (v ?? '').trim()).filter(Boolean);
    this.bind();
  }

  @Input()
  set trexFlagMode(m: Mode) {
    this.mode = m ?? 'all';
    this.bind();
  }

  @Input()
  set trexFlagElse(tpl: TemplateRef<unknown> | null) {
    this.elseTpl = tpl;
    // re-render with current visibility
    this.bind();
  }

  ngOnDestroy(): void {
    this.stop?.();
  }

  private bind() {
    this.stop?.();

    const signals = this.keys.map(key => {
      const inverted = key.startsWith('!');
      const clean = inverted ? key.substring(1) : key;
      const s = this.facade.isEnabledSignal(clean, true);
      return inverted ? computed(() => !s()) : s;
    });

    let visible = computed<boolean>(() => true);
    if (signals.length > 0) {
      visible =
        this.mode === 'any'
          ? computed(() => signals.some(s => s()))
          : computed(() => signals.every(s => s()));
    }

    const effectRef = effect(() => this.render(visible()));
    this.stop = () => effectRef.destroy();
  }

  private render(show: boolean) {
    this.vcr.clear();
    if (show) {
      this.vcr.createEmbeddedView(this.tpl);
    } else if (this.elseTpl) {
      this.vcr.createEmbeddedView(this.elseTpl);
    }
    this.cd.markForCheck();
  }
}


