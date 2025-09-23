import { BehaviorSubject } from 'rxjs';

export type Unsubscribe = () => void;

export interface Atom<T> {
  get(): T;
  set(v: T): void;
  subscribe(fn: (v: T) => void): Unsubscribe;
}

export function atom<T>(initial: T): Atom<T> {
  const subject = new BehaviorSubject<T>(initial);
  return {
    get: () => subject.value,
    set: (v) => subject.next(v),
    subscribe: (fn) => {
      const sub = subject.subscribe(fn);
      return () => sub.unsubscribe();
    }
  };
}
