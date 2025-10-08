import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';

@Component({
    selector: 'txb-schedule-date-picker',
    standalone: true,
    imports: [CommonModule],
    encapsulation: ViewEncapsulation.None,
    template: `<div class="">schedule date picker</div>`
})
export class TxbScheduleDatePickerComponent {}
