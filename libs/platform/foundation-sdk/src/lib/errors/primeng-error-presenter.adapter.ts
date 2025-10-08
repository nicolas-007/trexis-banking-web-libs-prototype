import { Provider } from '@angular/core';
import { MessageService } from 'primeng/api';
import { TOAST_PORT, ToastPort } from './error.tokens';

export function providePrimeNgErrorPresenter(): Provider {
  return {
    provide: TOAST_PORT,
    deps: [MessageService],
    useFactory: (messageService: MessageService): ToastPort => ({
      showError: (detail: string, opts?: { life?: number; data?: any }) =>
        messageService.add({
          severity: 'error',
          detail,
          life: opts?.life ?? 5000,
          data: opts?.data,
        }),
      clear: () => messageService.clear(),
    }),
  };
}


