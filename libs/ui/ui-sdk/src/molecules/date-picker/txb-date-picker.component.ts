import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';
import { DatePicker } from "primeng/datepicker";

@Component({
    selector: 'txb-date-picker',
    standalone: true,
    imports: [CommonModule, DatePicker],
    encapsulation: ViewEncapsulation.None,
    template: `<p-datePicker class="max-w-full" [inline]="true" [showWeek]="true"></p-datePicker>`
})
export class TxbDatePickerComponent {}
