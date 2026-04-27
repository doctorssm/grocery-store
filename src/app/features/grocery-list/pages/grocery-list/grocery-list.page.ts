import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { Dispatcher } from '@ngrx/signals/events';
import { GroceryItem } from '@core/models';
import { GroceryItemsStore } from '../../store/grocery-items/grocery-items.store';
import { GroceryItemsComponent } from '../../components/grocery-items/grocery-items.component';
import { SearchBarComponent } from '../../components';
import * as GroceryItemsEvents from '../../store/grocery-items/grocery-items.events';

@Component({
  selector: 'app-grocery-list-page',
  imports: [
    MatCardModule,
    MatIconModule,
    MatCheckboxModule,
    FormsModule,
    GroceryItemsComponent,
    SearchBarComponent,
  ],
  templateUrl: './grocery-list.page.html',
  styleUrl: './grocery-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GroceryListPage implements OnInit, OnDestroy {
  readonly dispatcher = inject(Dispatcher);
  readonly groceryItemsStore = inject(GroceryItemsStore);

  readonly groceryItems = this.groceryItemsStore.items;
  readonly editingItemId = this.groceryItemsStore.editingItemId;

  ngOnInit(): void {
    this.dispatcher.dispatch(GroceryItemsEvents.initGroceryItems());
  }

  ngOnDestroy(): void {
    this.dispatcher.dispatch(GroceryItemsEvents.clearGroceryItems());
  }

  onAddGroceryItem(name: string): void {
    this.dispatcher.dispatch(GroceryItemsEvents.addGroceryItem({ name }));
  }

  onEditGroceryItem(groceryItemId: string): void {
    this.dispatcher.dispatch(GroceryItemsEvents.editGroceryItem({ groceryItemId }));
  }

  onUpdateGroceryItem({ id, changes }: { id: string; changes: Partial<GroceryItem> }): void {
    this.dispatcher.dispatch(GroceryItemsEvents.updateGroceryItem({ id, changes }));
  }

  onIncreaseQuantity(groceryItemId: string): void {
    const current = this.groceryItems().find((g) => g.id === groceryItemId);
    if (current) {
      this.dispatcher.dispatch(
        GroceryItemsEvents.updateGroceryItem({
          id: groceryItemId,
          changes: { quantity: current.quantity + 1 },
        }),
      );
    }
  }

  onDecreaseQuantity(groceryItemId: string): void {
    const current = this.groceryItems().find((g: GroceryItem) => g.id === groceryItemId);
    if (current && current.quantity > 1) {
      this.dispatcher.dispatch(
        GroceryItemsEvents.updateGroceryItem({
          id: groceryItemId,
          changes: { quantity: current.quantity - 1 },
        }),
      );
    }
  }

  onDeleteGroceryItem(groceryItemId: string): void {
    this.dispatcher.dispatch(GroceryItemsEvents.deleteGroceryItem({ id: groceryItemId }));
  }

  onMarkAsBought({ groceryItemId, bought }: { groceryItemId: string; bought: boolean }): void {
    this.dispatcher.dispatch(
      GroceryItemsEvents.updateGroceryItem({ id: groceryItemId, changes: { bought } }),
    );
  }
}
