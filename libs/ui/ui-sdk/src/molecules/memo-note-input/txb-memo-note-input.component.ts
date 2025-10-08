import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';
import {TxbInputTextComponent} from "../../atoms/form/input-text/input-text.component";

@Component({
    selector: 'txb-memo-note-input',
    standalone: true,
    imports: [CommonModule, TxbInputTextComponent,],
    encapsulation: ViewEncapsulation.None,
    template: `<div class="">
        <div>Memo (Optional)</div>
        <txb-input-text></txb-input-text>
        <div>80 of 80 characters remaining</div>
    </div>`
})
export class TxbMemoNoteInputComponent {}
