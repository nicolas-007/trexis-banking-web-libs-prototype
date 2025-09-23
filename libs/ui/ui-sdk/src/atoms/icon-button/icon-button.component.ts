import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'txb-icon-button',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [CommonModule, ButtonModule],
  template: `
    <div class="relative inline-block">
      <p-button
        [icon]="icon"
        [rounded]="true"
        [text]="true"
        [severity]="severity"
        [size]="size"
        [ariaLabel]="ariaLabel"
        [styleClass]="styleClass"
        (onClick)="pressed.emit($event)"
      />

      <!-- Optional dot indicator -->
      <span *ngIf="dot"
            class="absolute top-1 right-1 inline-block w-2 h-2 rounded-full"
            [ngClass]="dotColorClass">
      </span>
    </div>
  `
})
export class TxbIconButtonComponent {
  /** PrimeIcons class, e.g., 'pi pi-bell' */
  @Input() icon?: string;

  /** PrimeNG button severity */
  @Input() severity: 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'help' | 'danger' | 'contrast' | undefined = undefined;

  /** PrimeNG button size */
  @Input() size: 'small' | 'large' | undefined = undefined;

  /** Accessible label for the button */
  @Input() ariaLabel?: string;

  /** Adds a small notification dot */
  @Input() dot = false;

  /** Tailwind class for the dot color; theme‑aware default */
  @Input() dotColorClass = 'bg-error-600';

  /** Extra classes for the button */
  @Input() styleClass = '';

  /** Click output */
  @Output() pressed = new EventEmitter<MouseEvent>();
}
