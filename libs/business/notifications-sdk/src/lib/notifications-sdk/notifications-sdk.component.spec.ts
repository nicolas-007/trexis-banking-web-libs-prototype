import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotificationsSdkComponent } from './notifications-sdk.component';

describe('NotificationsSdkComponent', () => {
    let component: NotificationsSdkComponent;
    let fixture: ComponentFixture<NotificationsSdkComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [NotificationsSdkComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(NotificationsSdkComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
