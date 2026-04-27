import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, signal } from '@angular/core';

import { GroceryStoreLayout } from './grocery-store.layout';
import { GroceryStore } from '@store/grocery/grocery.store';

describe('GroceryStoreLayout', () => {
  let component: GroceryStoreLayout;
  const mockStore: unknown & { title: ReturnType<typeof signal<string>> } = {
    title: signal('Grocery Store'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [{ provide: GroceryStore, useValue: mockStore }],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    TestBed.runInInjectionContext(() => {
      component = new GroceryStoreLayout();
    });
  });

  it('should expose headerTitle value from store', () => {
    expect(component.headerTitle()).toBe('Grocery Store');
  });

  it('should reflect updated store title signal', () => {
    mockStore.title.set('New Title');
    expect(component.headerTitle()).toBe('New Title');
  });
});
