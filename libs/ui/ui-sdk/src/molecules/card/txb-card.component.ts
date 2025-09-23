import { Component } from '@angular/core';

@Component({
  selector: 'txb-card',
  standalone: true,
  host: {
    class: 'block bg-surface-0 border border-gray-200 rounded-lg shadow-sm text-text-primary'
  },
  template: `<ng-content />`
})
export class TxbCardComponent {}

