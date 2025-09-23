import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StateSharedSdkComponent } from './state-shared-sdk.component';

describe('StateSharedSdkComponent', () => {
  let component: StateSharedSdkComponent;
  let fixture: ComponentFixture<StateSharedSdkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StateSharedSdkComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StateSharedSdkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
