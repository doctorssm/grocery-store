import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { GroceryItem } from '@core/models';
import { GroceryItemComponent } from '../grocery-item/grocery-item.component';

@Component({
  selector: 'app-grocery-items',
  imports: [GroceryItemComponent],
  templateUrl: './grocery-items.component.html',
  styleUrl: './grocery-items.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GroceryItemsComponent {
  readonly groceryItems = input.required<GroceryItem[]>();
  readonly editingItemId = input<string | null>(null);

  readonly editGroceryItem = output<string>();
  readonly updateGroceryItem = output<{ id: string; changes: Partial<GroceryItem> }>();
  readonly deleteGroceryItem = output<string>();
  readonly increaseQuantity = output<string>();
  readonly decreaseQuantity = output<string>();
  readonly markAsBought = output<{ groceryItemId: string; bought: boolean }>();

  onEditGroceryItem(groceryItemId: string): void {
    this.editGroceryItem.emit(groceryItemId);
  }

  onUpdateGroceryItem({ id, changes }: { id: string; changes: Partial<GroceryItem> }): void {
    this.updateGroceryItem.emit({ id, changes });
  }

  onDeleteGroceryItem(groceryItemId: string): void {
    this.deleteGroceryItem.emit(groceryItemId);
  }

  onIncreaseQuantity(groceryItemId: string): void {
    this.increaseQuantity.emit(groceryItemId);
  }

  onDecreaseQuantity(groceryItemId: string): void {
    this.decreaseQuantity.emit(groceryItemId);
  }

  onMarkAsBought(event: { groceryItemId: string; bought: boolean }): void {
    this.markAsBought.emit(event);
  }
}
