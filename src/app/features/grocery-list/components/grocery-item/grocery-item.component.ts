import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { GroceryItem } from '@core/models';

@Component({
  selector: 'app-grocery-item',
  imports: [MatCardModule, MatInputModule, MatButtonModule, MatIconModule, MatCheckboxModule],
  templateUrl: './grocery-item.component.html',
  styleUrl: './grocery-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GroceryItemComponent {
  readonly groceryItem = input.required<GroceryItem>();
  readonly editMode = input<boolean>(false);

  readonly editGroceryItem = output<string>();
  readonly deleteGroceryItem = output<string>();
  readonly increaseQuantity = output<string>();
  readonly decreaseQuantity = output<string>();
  readonly updateGroceryItem = output<{ id: string; changes: Partial<GroceryItem> }>();
  readonly markAsBought = output<{ groceryItemId: string; bought: boolean }>();

  onEditGroceryItem(): void {
    this.editGroceryItem.emit(this.groceryItem().id);
  }

  onUpdateGroceryItem(name: string): void {
    if (!name.trim()) {
      return;
    }

    this.updateGroceryItem.emit({
      id: this.groceryItem().id,
      changes: { name },
    });
  }

  onDeleteGroceryItem(): void {
    this.deleteGroceryItem.emit(this.groceryItem().id);
  }

  onIncreaseQuantity(): void {
    this.increaseQuantity.emit(this.groceryItem().id);
  }

  onDecreaseQuantity(): void {
    this.decreaseQuantity.emit(this.groceryItem().id);
  }

  onMarkAsBought(checked: boolean): void {
    this.markAsBought.emit({
      groceryItemId: this.groceryItem().id,
      bought: checked,
    });
  }
}
