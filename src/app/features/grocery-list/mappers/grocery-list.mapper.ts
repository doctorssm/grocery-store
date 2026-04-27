import { GroceryItem } from '@core/models';

export class GroceryListMapper {
  static toGroceryItem(name: string): GroceryItem {
    return {
      name,
      price: 0,
      quantity: 1,
      bought: false,
    } as GroceryItem;
  }
}
