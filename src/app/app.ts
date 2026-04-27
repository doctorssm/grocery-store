import { Component, signal } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { GroceryStoreLayout } from './core/layout';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [MatSidenavModule, MatSnackBarModule, GroceryStoreLayout, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('grocery-store');
}
