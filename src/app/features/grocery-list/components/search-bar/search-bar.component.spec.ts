import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';

import { SearchBarComponent } from './search-bar.component';

describe('SearchBarComponent', () => {
  let component: SearchBarComponent;
  let fixture: ComponentFixture<SearchBarComponent>;
  let inputRef: { nativeElement: { value: string } };

  beforeEach(async () => {
    TestBed.overrideComponent(SearchBarComponent, {
      set: {
        imports: [],
        template: '',
      },
    });

    await TestBed.configureTestingModule({
      imports: [SearchBarComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarComponent);
    component = fixture.componentInstance;
    // stub the required viewChild signal to a stable object reference
    inputRef = { nativeElement: { value: '' } };
    (component as unknown as { inputEl: () => { nativeElement: { value: string } } }).inputEl =
      () => inputRef;
    fixture.detectChanges();
  });

  it('should emit addGroceryItem with trimmed value and clear input', () => {
    const spy = jest.fn();
    component.addGroceryItem.subscribe(spy);

    inputRef.nativeElement.value = '  Milk  ';
    component.onAddGroceryItem();

    expect(spy).toHaveBeenCalledWith('Milk');
    expect(inputRef.nativeElement.value).toBe('');
  });

  it('should not emit when input is empty or whitespace', () => {
    const spy = jest.fn();
    component.addGroceryItem.subscribe(spy);

    inputRef.nativeElement.value = '   ';
    component.onAddGroceryItem();

    expect(spy).not.toHaveBeenCalled();
    expect(inputRef.nativeElement.value).toBe('   ');
  });

  it('inputValue should reflect current input text or empty string', () => {
    inputRef.nativeElement.value = 'Bread';
    expect(component.inputValue).toBe('Bread');

    inputRef.nativeElement.value = '';
    expect(component.inputValue).toBe('');
  });
});
