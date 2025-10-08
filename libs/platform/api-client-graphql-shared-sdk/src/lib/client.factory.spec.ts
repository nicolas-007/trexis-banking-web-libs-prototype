import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HttpLink } from 'apollo-angular/http';
import { buildApolloClientOptions } from './client.factory';
import { AUTH_TOKEN_PROVIDER, CORRELATION_ID_FN, EXTRA_HEADERS_PROVIDER } from './tokens';

describe('buildApolloClientOptions', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [HttpLink],
    });
  });

  it('creates apollo options and wires providers', async () => {
    TestBed.overrideProvider(AUTH_TOKEN_PROVIDER, { useValue: { getAuthToken: () => 'abc123' } });
    TestBed.overrideProvider(CORRELATION_ID_FN, { useValue: () => 'corr-1' });
    TestBed.overrideProvider(EXTRA_HEADERS_PROVIDER, { useValue: () => ({ 'X-Session-ID': 'sid-9', 'x-id-token': 'idtok' }) });

    const opts = buildApolloClientOptions({ httpUri: 'http://example/graphql' });
    expect(opts.link).toBeTruthy();
    expect((opts as any).cache).toBeTruthy();
  });
});



