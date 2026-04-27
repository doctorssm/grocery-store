import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';

import { GroceryItemsComponent } from './grocery-items.component';

describe('GroceryItemsComponent', () => {
  let component: GroceryItemsComponent;
  let fixture: ComponentFixture<GroceryItemsComponent>;

  beforeEach(async () => {
    TestBed.overrideComponent(GroceryItemsComponent, {
      set: {
        imports: [],
        template: '',
      },
    });

    await TestBed.configureTestingModule({
      imports: [GroceryItemsComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(GroceryItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should emit editGroceryItem', () => {
    const spy = jest.fn();
    component.editGroceryItem.subscribe(spy);
    component.onEditGroceryItem('1');
    expect(spy).toHaveBeenCalledWith('1');
  });

  it('should emit updateGroceryItem', () => {
    const spy = jest.fn();
    component.updateGroceryItem.subscribe(spy);
    component.onUpdateGroceryItem({ id: '1', changes: { name: 'Bread' } });
    expect(spy).toHaveBeenCalledWith({ id: '1', changes: { name: 'Bread' } });
  });

  it('should emit deleteGroceryItem', () => {
    const spy = jest.fn();
    component.deleteGroceryItem.subscribe(spy);
    component.onDeleteGroceryItem('1');
    expect(spy).toHaveBeenCalledWith('1');
  });

  it('should emit increaseQuantity', () => {
    const spy = jest.fn();
    component.increaseQuantity.subscribe(spy);
    component.onIncreaseQuantity('1');
    expect(spy).toHaveBeenCalledWith('1');
  });

  it('should emit decreaseQuantity', () => {
    const spy = jest.fn();
    component.decreaseQuantity.subscribe(spy);
    component.onDecreaseQuantity('1');
    expect(spy).toHaveBeenCalledWith('1');
  });

  it('should emit markAsBought', () => {
    const spy = jest.fn();
    component.markAsBought.subscribe(spy);
    const event = { groceryItemId: '1', bought: true };
    component.onMarkAsBought(event);
    expect(spy).toHaveBeenCalledWith(event);
  });
});
