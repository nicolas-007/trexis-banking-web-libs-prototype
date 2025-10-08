import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';

@Component({
    selector: 'txb-amount-input',
    standalone: true,
    imports: [CommonModule],
    encapsulation: ViewEncapsulation.None,
    template: `<div class="">amount input</div>`
})
export class TxbAmountInputComponent {}
