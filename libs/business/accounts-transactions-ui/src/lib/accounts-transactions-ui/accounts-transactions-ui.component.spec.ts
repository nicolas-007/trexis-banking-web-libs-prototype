import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountsTransactionsUiComponent } from './accounts-transactions-ui.component';

describe('AccountsTransactionsUiComponent', () => {
  let component: AccountsTransactionsUiComponent;
  let fixture: ComponentFixture<AccountsTransactionsUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountsTransactionsUiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountsTransactionsUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
