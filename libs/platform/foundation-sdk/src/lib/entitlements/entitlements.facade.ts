import { Injectable, Signal, WritableSignal, inject, signal } from '@angular/core';
import { map, of, shareReplay, switchMap, timer } from 'rxjs';
import { FOUNDATION_SDK_CONFIG } from '../config';
import {
  // Must be exported by @trexis/platform/api-client-graphql-shared-sdk
  ListUserEntitlementsGQL,
  ListEmployeeEntitlementsGQL,
  UserEntitlementChangedGQL,
  EmployeeEntitlementChangedGQL,
  type ListUserEntitlementsQuery,
  type ListEmployeeEntitlementsQuery,
} from '@trexis/platform-api-client-graphql-shared-sdk';

export interface Entitlement {
  functionDefinition: { types: string[]; value: string; category: string };
  permissions: string[];
}
export interface EntitlementMap {
  category: string;
  type: string;
  value: string;
  privilege: string;
}

@Injectable({ providedIn: 'root' })
export class EntitlementsFacade {
  private readonly cfg = inject(FOUNDATION_SDK_CONFIG);
  private readonly listUser = inject(ListUserEntitlementsGQL, { optional: true });
  private readonly listEmployee = inject(ListEmployeeEntitlementsGQL, { optional: true });
  private readonly userChanged = inject(UserEntitlementChangedGQL, { optional: true });
  private readonly empChanged = inject(EmployeeEntitlementChangedGQL, { optional: true });

  private readySig: WritableSignal<boolean> = signal(false);
  private entsSig: WritableSignal<EntitlementMap[]> = signal<EntitlementMap[]>([]);

  ready: Signal<boolean> = this.readySig.asReadonly();
  entitlements: Signal<EntitlementMap[]> = this.entsSig.asReadonly();

  /** Call once from shell bootstrap */
  init(): void {
    const isEmp = !!this.cfg?.entitlements?.isEmployeeApp;
    const pollMs = this.cfg?.entitlements?.pollIntervalMs ?? 30_000;

    // Initial load
    if (isEmp && this.listEmployee) {
      this.listEmployee.fetch({}, { fetchPolicy: 'network-only' })
        .pipe(map((r: any) => (r.data as ListEmployeeEntitlementsQuery).listEmployeeEntitlements ?? []))
        .subscribe((items: any) => this.set(items as any));
    } else if (!isEmp && this.listUser) {
      this.listUser.fetch({}, { fetchPolicy: 'network-only' })
        .pipe(map((r: any) => (r.data as ListUserEntitlementsQuery).listUserEntitlements ?? []))
        .subscribe((items: any) => this.set(items as any));
    }

    // Live updates → fallback to polling  
    if (isEmp && this.empChanged) {
      this.empChanged.subscribe({}).pipe(
        map((r: any) => r.data?.employeeEntitlementChanged ?? []),
        shareReplay(1)
      ).subscribe({
        next: (items: any) => this.set(items as any),
        error: () => {
          timer(0, pollMs).pipe(
            switchMap(() => {
              if (this.listEmployee) {
                return this.listEmployee.fetch({}, { fetchPolicy: 'network-only' });
              }
              return of({ data: null });
            }),
            map((r: any) => r.data?.listEmployeeEntitlements ?? [])
          ).subscribe((items: any) => this.set(items as any));
        }
      });
    } else if (!isEmp && this.userChanged) {
      this.userChanged.subscribe({}).pipe(
        map((r: any) => r.data?.userEntitlementChanged ?? []),
        shareReplay(1)
      ).subscribe({
        next: (items: any) => this.set(items as any),
        error: () => {
          timer(0, pollMs).pipe(
            switchMap(() => {
              if (this.listUser) {
                return this.listUser.fetch({}, { fetchPolicy: 'network-only' });
              }
              return of({ data: null });
            }),
            map((r: any) => r.data?.listUserEntitlements ?? [])
          ).subscribe((items: any) => this.set(items as any));
        }
      });
    }
  }

  async has(expr: string): Promise<boolean> {
    if (!expr) return false;
    const conds = this.parse(expr);
    return this.evalConds(conds, this.entsSig());
  }

  // ----- helpers -----
  private set(items: Entitlement[]) {
    const flat = this.flatten(items);
    this.entsSig.set(flat);
    this.readySig.set(true);
  }

  private flatten(list: Entitlement[]): EntitlementMap[] {
    const out: EntitlementMap[] = [];
    list?.forEach((e) => {
      const perms = new Set(e.permissions ?? []);
      const types = Array.isArray(e.functionDefinition?.types) ? e.functionDefinition.types : [];
      const base = {
        category: (e.functionDefinition?.category ?? '').replace(/\s+/g, ''),
        value: (e.functionDefinition?.value ?? '').replace(/\s+/g, ''),
      };
      for (const t of types) {
        const type = (t ?? '').replace(/\s+/g, '');
        for (const priv of ['READ','LIST','CREATE','UPDATE','DELETE','APPROVE','CANCEL']) {
          if (perms.has(priv)) out.push({ ...base, type, privilege: priv.toLowerCase() });
        }
      }
    });
    return out;
  }

  private parse(expr: string) {
    const tokens = expr.trim().split(/\s+/);
    const conds: { not: boolean; parts: string[]; logic: 'AND'|'OR' }[] = [];
    let i = 0; let logic: 'AND'|'OR' = 'AND';
    while (i < tokens.length) {
      const tok = tokens[i++];
      if (tok === 'AND' || tok === 'OR') { logic = tok; continue; }
      const not = tok.startsWith('!');
      const body = not ? tok.slice(1) : tok;
      conds.push({ not, parts: body.split('.'), logic });
      logic = 'AND';
    }
    return conds;
  }

  private evalConds(
    conds: { not: boolean; parts: string[]; logic: 'AND'|'OR' }[],
    rows: EntitlementMap[]
  ): boolean {
    const evalOne = (c: any) => {
      const [category, privilege, type, value] = c.parts;
      const hit = rows.some(r =>
        r.category === (category ?? '') &&
        r.privilege === (privilege ?? '').toLowerCase() &&
        r.type === (type ?? '') &&
        r.value === (value ?? '')
      );
      return c.not ? !hit : hit;
    };
    let acc = true; let last: 'AND'|'OR' = 'AND';
    for (const c of conds) {
      const v = evalOne(c);
      acc = last === 'AND' ? acc && v : acc || v;
      last = c.logic;
    }
    return acc;
  }
}


