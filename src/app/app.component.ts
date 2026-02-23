import { Component } from '@angular/core';
import { ProductListComponent } from './components/product-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // We must "import" the child component here to use its tag in the template
  imports: [ProductListComponent], 
  template: `
    <!-- Header Navigation -->
    <header class="bg-indigo-700 text-white shadow-lg p-4 mb-6">
      <div class="container mx-auto flex justify-between items-center">
        <h1 class="text-2xl font-bold tracking-tight">Inventory Manager</h1>
        <div class="text-sm bg-indigo-800 px-3 py-1 rounded-full">Angular 19+</div>
      </div>
    </header>

    <main class="container mx-auto px-4">
      <!-- This tag renders your grid, search, and filters -->
      <app-product-list />
    </main>
  `
})
export class AppComponent {}
