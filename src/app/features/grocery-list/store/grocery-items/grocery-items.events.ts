import { type } from '@ngrx/signals';
import { event } from '@ngrx/signals/events';
import { GroceryItem } from '@core/models';

export const initGroceryItems = event('[Grocery Items] Init');

export const loadGroceryItems = event('[Grocery Items] Load Grocery Items');

export const loadGroceryItemsSuccess = event(
  '[Grocery Items] Load Grocery Items Success',
  type<{ items: GroceryItem[] }>(),
);

export const loadGroceryItemsFailure = event(
  '[Grocery Items] Load Grocery Items Failure',
  type<{ error: string }>(),
);

export const editGroceryItem = event(
  '[Grocery Items] Edit Item',
  type<{ groceryItemId: string }>(),
);

export const deleteGroceryItem = event('[Grocery Items] Delete Item', type<{ id: string }>());

export const deleteGroceryItemSuccess = event(
  '[Grocery Items] Delete Item Success',
  type<{ id: string }>(),
);
export const deleteGroceryItemFailure = event(
  '[Grocery Items] Delete Item Failure',
  type<{ error: string }>(),
);

export const updateGroceryItem = event(
  '[Grocery Items] Update Item',
  type<{ id: string; changes: Partial<GroceryItem> }>(),
);

export const updateGroceryItemSuccess = event(
  '[Grocery Items] Update Item Success',
  type<{ item: GroceryItem }>(),
);

export const updateGroceryItemFailure = event(
  '[Grocery Items] Update Item Failure',
  type<{ error: string }>(),
);

export const addGroceryItem = event('[Grocery Items] Add Item', type<{ name: string }>());

export const addGroceryItemSuccess = event(
  '[Grocery Items] Add Item Success',
  type<{ item: GroceryItem }>(),
);

export const addGroceryItemFailure = event(
  '[Grocery Items] Add Item Failure',
  type<{ error: string }>(),
);

export const clearGroceryItems = event('[Grocery Items] Clear');
