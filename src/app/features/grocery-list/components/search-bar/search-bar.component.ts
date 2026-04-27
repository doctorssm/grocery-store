import { Component, ChangeDetectionStrategy, ElementRef, viewChild, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-search-bar',
  imports: [MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent {
  readonly addGroceryItem = output<string>();

  readonly inputEl = viewChild.required<ElementRef<HTMLInputElement>>('newItem');

  get inputValue() {
    return this.inputEl().nativeElement.value || '';
  }

  onAddGroceryItem(): void {
    const name = this.inputValue.trim();

    if (!name) {
      return;
    }

    this.addGroceryItem.emit(name);
    this.clearInput();
  }

  private clearInput() {
    this.inputEl().nativeElement.value = '';
  }
}
