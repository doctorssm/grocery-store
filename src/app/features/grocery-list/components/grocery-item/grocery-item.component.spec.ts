import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { NO_ERRORS_SCHEMA } from '@angular/core';

import { GroceryItemComponent } from './grocery-item.component';

describe('GroceryItemComponent', () => {
  let component: GroceryItemComponent;
  let fixture: ComponentFixture<GroceryItemComponent>;
  const mockItem = {
    id: '1',
    name: 'Milk',
    price: 2.5,
    quantity: 1,
    bought: false,
  };

  beforeEach(async () => {
    TestBed.overrideComponent(GroceryItemComponent, {
      set: {
        imports: [],
        template: '',
      },
    });

    await TestBed.configureTestingModule({
      imports: [GroceryItemComponent, FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(GroceryItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('groceryItem', mockItem);
    fixture.detectChanges();
  });

  it('should emit editGroceryItem with item id', () => {
    const spy = jest.fn();
    component.editGroceryItem.subscribe(spy);

    component.onEditGroceryItem();

    expect(spy).toHaveBeenCalledWith(mockItem.id);
  });

  it('should emit updateGroceryItem with id and name when non-empty', () => {
    const spy = jest.fn();
    component.updateGroceryItem.subscribe(spy);

    component.onUpdateGroceryItem('Bread');

    expect(spy).toHaveBeenCalledWith({ id: mockItem.id, changes: { name: 'Bread' } });
  });

  it('should not emit updateGroceryItem when name is empty or whitespace', () => {
    const spy = jest.fn();
    component.updateGroceryItem.subscribe(spy);

    component.onUpdateGroceryItem('   ');

    expect(spy).not.toHaveBeenCalled();
  });

  it('should emit deleteGroceryItem with item id', () => {
    const spy = jest.fn();
    component.deleteGroceryItem.subscribe(spy);

    component.onDeleteGroceryItem();

    expect(spy).toHaveBeenCalledWith(mockItem.id);
  });

  it('should emit increaseQuantity with item id', () => {
    const spy = jest.fn();
    component.increaseQuantity.subscribe(spy);

    component.onIncreaseQuantity();

    expect(spy).toHaveBeenCalledWith(mockItem.id);
  });

  it('should emit decreaseQuantity with item id', () => {
    const spy = jest.fn();
    component.decreaseQuantity.subscribe(spy);

    component.onDecreaseQuantity();

    expect(spy).toHaveBeenCalledWith(mockItem.id);
  });

  it('should emit markAsBought with groceryItemId and checked state', () => {
    const spy = jest.fn();
    component.markAsBought.subscribe(spy);

    component.onMarkAsBought(true);

    expect(spy).toHaveBeenCalledWith({ groceryItemId: mockItem.id, bought: true });
  });
});
