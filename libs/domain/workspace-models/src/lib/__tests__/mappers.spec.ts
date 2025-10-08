import { mapUserWorkspaces, pickInitialWorkspaceId } from '../mappers';

describe('workspace mappers', () => {
  it('maps user workspaces', () => {
    const mapped = mapUserWorkspaces({
      listWorkspaces: {
        defaultId: 'w2',
        workspaces: [{ id: 'w1', name: 'W1' }, { id: 'w2', displayName: 'W2' }]
      }
    });
    expect(mapped.defaultId).toBe('w2');
    expect(mapped.items.map(i => i.id)).toEqual(['w1', 'w2']);
  });

  it('pickInitialWorkspaceId respects persisted id', () => {
    const list = { defaultId: 'd', items: [{ id: 'a' }, { id: 'b' }] } as any;
    expect(pickInitialWorkspaceId(list, 'b')).toBe('b');
  });
});
