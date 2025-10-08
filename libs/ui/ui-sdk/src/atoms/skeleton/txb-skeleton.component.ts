import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { Skeleton } from "primeng/skeleton";

@Component({
    selector: 'txb-skeleton',
    standalone: true,
    imports: [CommonModule, Skeleton],
    encapsulation: ViewEncapsulation.None,
    template: `
        <p-skeleton height="2rem" styleClass="mb-2" borderRadius="16px" />
    `
})
export class TxbSkeletonComponent {}
