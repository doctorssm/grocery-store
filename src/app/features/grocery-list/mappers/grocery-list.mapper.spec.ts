import { GroceryListMapper } from './grocery-list.mapper';

describe('GroceryListMapper', () => {
  describe('toGroceryItem', () => {
    it('should map name and default fields correctly', () => {
      const result = GroceryListMapper.toGroceryItem('Milk');

      expect(result).toEqual({
        name: 'Milk',
        price: 0,
        quantity: 1,
        bought: false,
      });
    });

    it('should not assign an id', () => {
      const result = GroceryListMapper.toGroceryItem('Bread');
      expect((result as unknown as { id?: string }).id).toBeUndefined();
    });

    it('should preserve provided name as-is (no trimming)', () => {
      const result = GroceryListMapper.toGroceryItem('  Eggs  ');
      expect(result.name).toBe('  Eggs  ');
    });
  });
});
