import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EntitlementsContractsComponent } from './entitlements-contracts.component';

describe('EntitlementsContractsComponent', () => {
    let component: EntitlementsContractsComponent;
    let fixture: ComponentFixture<EntitlementsContractsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [EntitlementsContractsComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(EntitlementsContractsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
