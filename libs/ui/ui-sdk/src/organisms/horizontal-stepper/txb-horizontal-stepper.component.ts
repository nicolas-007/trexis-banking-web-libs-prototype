import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';
import {Step, StepList, Stepper} from "primeng/stepper";

@Component({
    selector: 'txb-horizontal-stepper',
    standalone: true,
    imports: [CommonModule, Stepper, StepList, Step],
    encapsulation: ViewEncapsulation.None,
    template: `
        <p-stepper [value]="1" class="basis-[50rem]" [linear]="true">
            <p-step-list>
                <p-step [value]="1">Header I</p-step>
                <p-step [value]="2">Header II</p-step>
                <p-step [value]="3">Header II</p-step>
            </p-step-list>
        </p-stepper>
    `
})
export class TxbHorizontalStepperComponent {}
