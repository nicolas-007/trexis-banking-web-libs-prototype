import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WorkspaceModelsComponent } from './workspace-models.component';

describe('WorkspaceModelsComponent', () => {
    let component: WorkspaceModelsComponent;
    let fixture: ComponentFixture<WorkspaceModelsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [WorkspaceModelsComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(WorkspaceModelsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
