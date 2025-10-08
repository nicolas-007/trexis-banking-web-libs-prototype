import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';

@Component({
    selector: 'txb-fee-disclosure-info',
    standalone: true,
    imports: [CommonModule],
    encapsulation: ViewEncapsulation.None,
    template: `<div class="">fee disclosure info</div>`
})
export class TxbFeeDisclosureInfoComponent {}
