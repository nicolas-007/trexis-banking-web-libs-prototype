import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { TxbAccountCardFullComponent } from "../account-card-full/txb-account-card-credit.component";

@Component({
    selector: 'txb-account-selector-to',
    standalone: true,
    imports: [CommonModule, TxbAccountCardFullComponent],
    encapsulation: ViewEncapsulation.None,
    template: `<txb-account-card-full></txb-account-card-full>`
})
export class TxbAccountSelectorToComponent {}
