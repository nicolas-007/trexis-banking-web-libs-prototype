import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FoundationSdkComponent } from './foundation-sdk.component';

describe('FoundationSdkComponent', () => {
    let component: FoundationSdkComponent;
    let fixture: ComponentFixture<FoundationSdkComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FoundationSdkComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(FoundationSdkComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
