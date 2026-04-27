import { computed, inject } from '@angular/core';
import { signalStore, withComputed, withState } from '@ngrx/signals';
import { NavigationEnd, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';

function resolveTitle(url: string): string {
  switch (true) {
    case url.startsWith('/grocery-list'):
      return 'Grocery List';
    default:
      return '';
  }
}

export const GroceryStore = signalStore(
  { providedIn: 'root' },
  withState({}),
  withComputed(() => {
    const router = inject(Router);
    const url = toSignal(
      router.events.pipe(
        filter((e) => e instanceof NavigationEnd),
        startWith(null),
        map(() => router.url),
      ),
      { initialValue: router.url },
    );

    return {
      title: computed(() => resolveTitle(url())),
    };
  }),
);
