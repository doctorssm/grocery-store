import { inject } from '@angular/core';
import { signalStore, withState } from '@ngrx/signals';
import { withReducer, on, withEffects, Events } from '@ngrx/signals/events';
import { MatSnackBar } from '@angular/material/snack-bar';
import { mapResponse } from '@ngrx/operators';
import { GroceryItemsApiService } from '@api/grocery-items.api.service';
import { GroceryItem } from '@core/models';
import { map, of, switchMap, tap } from 'rxjs';
import { GroceryListMapper } from '../../mappers';
import * as GroceryItemsEvents from './grocery-items.events';

interface GroceryItemsState {
  items: GroceryItem[];
  loading: boolean;
  editingItemId: string | null;
  error: string | null;
}

const initialState: GroceryItemsState = {
  items: [],
  loading: false,
  editingItemId: null,
  error: null,
};

export const GroceryItemsStore = signalStore(
  { providedIn: 'root' },
  withState<GroceryItemsState>(initialState),
  withReducer(
    on(GroceryItemsEvents.loadGroceryItems, (_, state) => ({
      ...state,
      loading: true,
      error: null,
    })),

    on(GroceryItemsEvents.loadGroceryItemsSuccess, ({ payload }, state) => ({
      ...state,
      items: payload.items,
      loading: false,
    })),

    on(GroceryItemsEvents.editGroceryItem, ({ payload }, state) => ({
      ...state,
      editingItemId: payload.groceryItemId,
    })),

    on(GroceryItemsEvents.deleteGroceryItem, (_, state) => ({
      ...state,
      loading: true,
      error: null,
    })),

    on(GroceryItemsEvents.deleteGroceryItemSuccess, ({ payload }, state) => ({
      ...state,
      items: state.items.filter((i) => i.id !== payload.id),
      loading: false,
    })),

    on(GroceryItemsEvents.deleteGroceryItemFailure, ({ payload }, state) => ({
      ...state,
      loading: false,
      error: payload.error,
    })),

    on(GroceryItemsEvents.updateGroceryItem, ({ payload }, state) => {
      return {
        ...state,
        editingItemId: null,
        items: state.items.map((i) => (i.id === payload.id ? { ...i, ...payload.changes } : i)),
      };
    }),

    on(GroceryItemsEvents.updateGroceryItemSuccess, ({ payload }, state) => ({
      ...state,
      items: state.items.map((i) => (i.id === payload.item.id ? payload.item : i)),
      loading: false,
    })),

    on(GroceryItemsEvents.updateGroceryItemFailure, ({ payload }, state) => ({
      ...state,
      loading: false,
      error: payload.error,
    })),

    on(GroceryItemsEvents.addGroceryItem, (_, state) => ({
      ...state,
      loading: true,
      error: null,
    })),

    on(GroceryItemsEvents.addGroceryItemSuccess, ({ payload }, state) => ({
      ...state,
      items: [payload.item, ...state.items],
      loading: false,
    })),

    on(GroceryItemsEvents.addGroceryItemFailure, ({ payload }, state) => ({
      ...state,
      loading: false,
      error: payload.error,
    })),

    on(GroceryItemsEvents.clearGroceryItems, () => ({
      ...initialState,
    })),
  ),
  withEffects(
    (
      store,
      events = inject(Events),
      groceryApiService = inject(GroceryItemsApiService),
      snackBar = inject(MatSnackBar),
    ) => ({
      initGroceryItems$: events
        .on(GroceryItemsEvents.initGroceryItems)
        .pipe(map(() => GroceryItemsEvents.loadGroceryItems())),

      loadGroceryItems$: events.on(GroceryItemsEvents.loadGroceryItems).pipe(
        switchMap(() =>
          groceryApiService.getGroceryItems().pipe(
            mapResponse({
              next: (items) => GroceryItemsEvents.loadGroceryItemsSuccess({ items }),
              error: (error) =>
                of(GroceryItemsEvents.loadGroceryItemsFailure({ error: String(error) })),
            }),
          ),
        ),
      ),

      deleteGroceryItem$: events.on(GroceryItemsEvents.deleteGroceryItem).pipe(
        switchMap(({ payload }) =>
          groceryApiService.deleteGroceryItem(payload.id).pipe(
            mapResponse({
              next: () => GroceryItemsEvents.deleteGroceryItemSuccess({ id: payload.id }),
              error: (error) =>
                of(GroceryItemsEvents.deleteGroceryItemFailure({ error: String(error) })),
            }),
          ),
        ),
      ),

      deleteGroceryItemSuccess$: events.on(GroceryItemsEvents.deleteGroceryItemSuccess).pipe(
        tap(() => {
          snackBar.open('Item deleted successfully');
        }),
      ),

      updateGroceryItem$: events.on(GroceryItemsEvents.updateGroceryItem).pipe(
        switchMap(({ payload }) =>
          groceryApiService.updateGroceryItem(payload.id, payload.changes).pipe(
            mapResponse({
              next: (item) => GroceryItemsEvents.updateGroceryItemSuccess({ item }),
              error: (error) =>
                of(GroceryItemsEvents.updateGroceryItemFailure({ error: String(error) })),
            }),
          ),
        ),
      ),

      updateGroceryItemSuccess$: events.on(GroceryItemsEvents.updateGroceryItemSuccess).pipe(
        tap(() => {
          snackBar.open('Item updated successfully');
        }),
      ),

      addGroceryItem$: events.on(GroceryItemsEvents.addGroceryItem).pipe(
        map(({ payload }) => GroceryListMapper.toGroceryItem(payload.name)),
        switchMap((item) =>
          groceryApiService.addGroceryItem(item).pipe(
            mapResponse({
              next: (item) => GroceryItemsEvents.addGroceryItemSuccess({ item }),
              error: (error) =>
                of(GroceryItemsEvents.addGroceryItemFailure({ error: String(error) })),
            }),
          ),
        ),
      ),
    }),
  ),
);
