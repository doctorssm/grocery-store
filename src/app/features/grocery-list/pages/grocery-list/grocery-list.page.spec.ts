import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, signal } from '@angular/core';

import { GroceryListPage } from './grocery-list.page';
import { Dispatcher } from '@ngrx/signals/events';
import { GroceryItemsStore } from '../../store/grocery-items/grocery-items.store';
import * as GroceryItemsEvents from '../../store/grocery-items/grocery-items.events';

describe('GroceryListPage', () => {
  let component: GroceryListPage;
  let fixture: ComponentFixture<GroceryListPage>;
  let dispatcher: { dispatch: jest.Mock };
  let store: unknown;

  beforeEach(async () => {
    TestBed.overrideComponent(GroceryListPage, {
      set: {
        imports: [],
        template: '',
      },
    });

    dispatcher = { dispatch: jest.fn() };
    store = {
      items: signal<unknown[]>([]),
      editingItemId: signal<string | null>(null),
    };

    await TestBed.configureTestingModule({
      imports: [GroceryListPage],
      providers: [
        { provide: Dispatcher, useValue: dispatcher },
        { provide: GroceryItemsStore, useValue: store },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(GroceryListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should dispatch init on ngOnInit', () => {
    expect(dispatcher.dispatch).toHaveBeenCalledWith(GroceryItemsEvents.initGroceryItems());
  });

  it('should dispatch clear on ngOnDestroy', () => {
    dispatcher.dispatch.mockClear();
    component.ngOnDestroy();
    expect(dispatcher.dispatch).toHaveBeenCalledWith(GroceryItemsEvents.clearGroceryItems());
  });

  it('should dispatch add on onAddGroceryItem', () => {
    dispatcher.dispatch.mockClear();
    component.onAddGroceryItem('Milk');
    expect(dispatcher.dispatch).toHaveBeenCalledWith(
      GroceryItemsEvents.addGroceryItem({ name: 'Milk' }),
    );
  });

  it('should dispatch edit on onEditGroceryItem', () => {
    dispatcher.dispatch.mockClear();
    component.onEditGroceryItem('1');
    expect(dispatcher.dispatch).toHaveBeenCalledWith(
      GroceryItemsEvents.editGroceryItem({ groceryItemId: '1' }),
    );
  });

  it('should dispatch update on onUpdateGroceryItem', () => {
    dispatcher.dispatch.mockClear();
    component.onUpdateGroceryItem({ id: '1', changes: { name: 'Bread' } });
    expect(dispatcher.dispatch).toHaveBeenCalledWith(
      GroceryItemsEvents.updateGroceryItem({ id: '1', changes: { name: 'Bread' } }),
    );
  });

  it('should dispatch update with +1 quantity on onIncreaseQuantity when item exists', () => {
    dispatcher.dispatch.mockClear();
    store.items.set([
      { id: '1', name: 'Milk', price: 2, quantity: 2, bought: false },
      { id: '2', name: 'Bread', price: 1, quantity: 1, bought: false },
    ]);
    component.onIncreaseQuantity('1');
    expect(dispatcher.dispatch).toHaveBeenCalledWith(
      GroceryItemsEvents.updateGroceryItem({ id: '1', changes: { quantity: 3 } }),
    );
  });

  it('should dispatch update with -1 quantity on onDecreaseQuantity when quantity > 1', () => {
    dispatcher.dispatch.mockClear();
    store.items.set([{ id: '1', name: 'Milk', price: 2, quantity: 2, bought: false }]);
    component.onDecreaseQuantity('1');
    expect(dispatcher.dispatch).toHaveBeenCalledWith(
      GroceryItemsEvents.updateGroceryItem({ id: '1', changes: { quantity: 1 } }),
    );
  });

  it('should not dispatch on onDecreaseQuantity when quantity == 1', () => {
    dispatcher.dispatch.mockClear();
    store.items.set([{ id: '1', name: 'Milk', price: 2, quantity: 1, bought: false }]);
    component.onDecreaseQuantity('1');
    expect(dispatcher.dispatch).not.toHaveBeenCalled();
  });

  it('should dispatch update bought on onMarkAsBought', () => {
    dispatcher.dispatch.mockClear();
    component.onMarkAsBought({ groceryItemId: '1', bought: true });
    expect(dispatcher.dispatch).toHaveBeenCalledWith(
      GroceryItemsEvents.updateGroceryItem({ id: '1', changes: { bought: true } }),
    );
  });
});
