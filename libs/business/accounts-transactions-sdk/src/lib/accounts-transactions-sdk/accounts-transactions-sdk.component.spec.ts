import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountsTransactionsSdkComponent } from './accounts-transactions-sdk.component';

describe('AccountsTransactionsSdkComponent', () => {
  let component: AccountsTransactionsSdkComponent;
  let fixture: ComponentFixture<AccountsTransactionsSdkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountsTransactionsSdkComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountsTransactionsSdkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
