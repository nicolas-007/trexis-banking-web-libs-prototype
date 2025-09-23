import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataModelSharedSdkComponent } from './data-model-shared-sdk.component';

describe('DataModelSharedSdkComponent', () => {
  let component: DataModelSharedSdkComponent;
  let fixture: ComponentFixture<DataModelSharedSdkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataModelSharedSdkComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DataModelSharedSdkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
