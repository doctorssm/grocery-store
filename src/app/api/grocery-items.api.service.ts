import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GroceryItem } from '@core/models';

@Injectable({ providedIn: 'root' })
export class GroceryItemsApiService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = '/api/groceries';

  getGroceryItems(): Observable<GroceryItem[]> {
    return this.http.get<GroceryItem[]>(this.baseUrl);
  }

  addGroceryItem(item: Omit<GroceryItem, 'id'>): Observable<GroceryItem> {
    return this.http.post<GroceryItem>(this.baseUrl, item);
  }

  updateGroceryItem(id: string, changes: Partial<GroceryItem>): Observable<GroceryItem> {
    return this.http.patch<GroceryItem>(`${this.baseUrl}/${id}`, changes);
  }

  deleteGroceryItem(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
