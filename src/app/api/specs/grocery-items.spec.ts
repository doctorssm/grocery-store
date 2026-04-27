import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { GroceryItemsApiService } from '../grocery-items.api.service';

describe('GroceryItemsApiService', () => {
  let service: GroceryItemsApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(GroceryItemsApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getGroceryItems should GET list of items', () => {
    const mockItems = [
      { id: '1', name: 'Milk', price: 2.5, quantity: 1, bought: false },
      { id: '2', name: 'Bread', price: 1.2, quantity: 2, bought: true },
    ];

    let result;
    service.getGroceryItems().subscribe((items) => (result = items));

    const req = httpMock.expectOne('/api/groceries');
    expect(req.request.method).toBe('GET');
    req.flush(mockItems);

    expect(result).toEqual(mockItems);
  });

  it('addGroceryItem should POST a new item', () => {
    const payload = { name: 'Eggs', price: 3.4, quantity: 1, bought: false };
    const response = { id: '10', ...payload };

    let result;
    service.addGroceryItem(payload).subscribe((item) => (result = item));

    const req = httpMock.expectOne('/api/groceries');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(payload);
    req.flush(response);

    expect(result).toEqual(response);
  });

  it('updateGroceryItem should PATCH item by id', () => {
    const id = '1';
    const changes = { name: 'Skim Milk' };
    const response = { id, name: 'Skim Milk', price: 2.5, quantity: 1, bought: false };

    let result;
    service.updateGroceryItem(id, changes).subscribe((item) => (result = item));

    const req = httpMock.expectOne(`/api/groceries/${id}`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual(changes);
    req.flush(response);

    expect(result).toEqual(response);
  });

  it('deleteGroceryItem should DELETE item by id', () => {
    const id = '1';

    let completed = false;
    service.deleteGroceryItem(id).subscribe({ complete: () => (completed = true) });

    const req = httpMock.expectOne(`/api/groceries/${id}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);

    expect(completed).toBe(true);
  });
});
