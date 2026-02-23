// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('pcms');
// }

import { Component } from '@angular/core';
import { ProductListComponent } from './components/product-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Top Navigation Bar -->
      <nav class="bg-emerald-700 p-4 shadow-lg text-white">
        <div class="container mx-auto flex justify-between items-center">
          <h1 class="text-xl font-bold italic underline decoration-indigo-300">
            PCMS (Product Catalog Management System)
          </h1>
          <span class="text-xs bg-indigo-500 px-2 py-1 rounded">V21.1</span>
        </div>
      </nav>

      <!-- Main Content Area -->
      <main class="container mx-auto mt-4">
        <!-- This renders your Grid, Search, and Category Filter -->
        <app-product-list />
      </main>
    </div>
  `
})
export class App {}

