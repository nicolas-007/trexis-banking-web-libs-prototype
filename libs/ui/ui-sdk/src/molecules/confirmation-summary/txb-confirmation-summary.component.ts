import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';

@Component({
    selector: 'txb-confirmation-summary',
    standalone: true,
    imports: [CommonModule],
    encapsulation: ViewEncapsulation.None,
    template: `<div class="">confirmation summary</div>`
})
export class TxbConfirmationSummaryComponent {}
