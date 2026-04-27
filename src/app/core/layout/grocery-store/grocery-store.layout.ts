import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { GroceryStore } from '@store/grocery/grocery.store';

@Component({
  selector: 'app-grocery-store-layout',
  imports: [RouterOutlet, MatIcon],
  templateUrl: './grocery-store.layout.html',
  styleUrl: './grocery-store.layout.scss',
})
export class GroceryStoreLayout {
  private readonly groceryStore = inject(GroceryStore);

  readonly headerTitle = this.groceryStore.title;
}
