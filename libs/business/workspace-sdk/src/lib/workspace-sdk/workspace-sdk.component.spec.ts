import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WorkspaceSdkComponent } from './workspace-sdk.component';

describe('WorkspaceSdkComponent', () => {
    let component: WorkspaceSdkComponent;
    let fixture: ComponentFixture<WorkspaceSdkComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [WorkspaceSdkComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(WorkspaceSdkComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
