import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IdentitySharedSdkComponent } from './identity-shared-sdk.component';

describe('IdentitySharedSdkComponent', () => {
  let component: IdentitySharedSdkComponent;
  let fixture: ComponentFixture<IdentitySharedSdkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IdentitySharedSdkComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IdentitySharedSdkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
