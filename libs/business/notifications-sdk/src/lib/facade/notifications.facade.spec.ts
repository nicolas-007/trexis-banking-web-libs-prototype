import { TestBed } from '@angular/core/testing';
import { NotificationsFacade } from './notifications.facade';
import { NOTIFICATIONS_API, NotificationsApi } from '../ports/notifications.api';
import { of } from 'rxjs';

describe('NotificationsFacade', () => {
  it('delegates to the API port', () => {
    const apiMock: NotificationsApi = {
      list: jest.fn().mockReturnValue(of({})),
      markRead: jest.fn().mockReturnValue(of({})),
      notifications$: jest.fn().mockReturnValue(of({})),
      banner$: jest.fn().mockReturnValue(of([])),
    };
    TestBed.configureTestingModule({
      providers: [{ provide: NOTIFICATIONS_API, useValue: apiMock }],
    });
    const facade = TestBed.inject(NotificationsFacade);
    facade.list({} as any).subscribe();
    expect(apiMock.list).toHaveBeenCalled();
    facade.notifications$().subscribe();
    expect(apiMock.notifications$).toHaveBeenCalled();
  });
});


