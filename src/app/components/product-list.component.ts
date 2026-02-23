import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { Product, Category } from '../models/inventory.models';
import { ProductFormComponent } from './product-form.component'
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductFormComponent],
  template: `
    <div class="p-6 max-w-7xl mx-auto relative">
        <!-- THE MODAL OVERLAY -->
        @if (showForm()) {
            <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div class="w-full max-w-md">
                    <app-product-form 
                        [categories]="categories()" 
                        [product]="selectedProduct()"
                        (onSave)="handleSave()"
                        (onCancel)="closeForm()" />
                </div>
            </div>
        }

        <div class="p-6 max-w-7xl mx-auto">
            <div class="flex flex-col md:flex-row justify-between mb-6 gap-4">
                <!-- Search & Filter -->
                <div class="flex gap-2 flex-1">
                <input [(ngModel)]="searchQuery" (input)="loadProducts()" placeholder="Search SKU or Name..." 
                        class="border p-2 rounded w-full md:w-64 focus:ring-2 focus:ring-blue-500 outline-none" />
                
                <select [(ngModel)]="selectedCategory" (change)="loadProducts()" class="border p-2 rounded outline-none">
                    <option [value]="null">All Categories</option>
                    @for (cat of categories(); track cat.id) {
                    <option [value]="cat.id">{{cat.name}}</option>
                    }
                </select>
                </div>
                
                <button (click)="openForm()" class="bg-emerald-500 text-white px-4 py-2 rounded hover:bg-emerald-700 transition">
                + Add Product
                </button>
            </div>

            @if (loading()) { 
                <div class="text-center py-10">Loading products...</div> 
            } @else {
                @if (products().length > 0) {
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        @for (p of products(); track p.id) {
                            <div class="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition">
                                <div class="flex justify-between items-start">
                                <h3 class="font-bold text-lg">{{p.name}}</h3>
                                <span class="text-xs bg-gray-100 px-2 py-1 rounded">{{p.sku}}</span>
                                </div>
                                <p class="text-gray-600 text-sm my-2">{{p.description}}</p>
                                <div class="flex justify-between items-center mt-4">
                                <span class="text-blue-600 font-bold">\R{{p.price}}</span>
                                <div class="flex gap-2">
                                    <button (click)="openForm(p)" 
                                            class="text-sm font-semibold text-indigo-600 hover:text-indigo-900 cursor-pointer px-2 py-1">
                                        Edit
                                    </button>                
                                    <button (click)="deleteProduct(p.id)" class="text-sm text-red-500 underline">Delete</button>
                                </div>
                                </div>
                            </div>
                        }
                    </div>
                } @else {
                    <div class="flex flex-col items-center justify-center py-20 bg-white rounded border-1 border border-slate-200">
                        <div class="bg-slate-100 p-4 rounded-full mb-4">
                            <svg xmlns="http://www.w3.org" class="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="box-open" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                        <h3 class="text-xl font-bold text-slate-700">No products found</h3>
                        @if (this.searchQuery || this.selectedCategory) {
                            <p class="text-slate-500 mt-2 text-center max-w-xs">
                                We couldn't find any items matching your current filters or search query.
                            </p>
                        
                            <button (click)="resetFilters()" class="mt-6 text-emerald-500  font-semibold hover:text-emerald-700  transition-colors">
                                Clear all filters
                            </button>
                        }
                    </div>
                }
            }
        </div>
    </div>
  `
})
export class ProductListComponent implements OnInit {
  private api = inject(ApiService);
  
  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  loading = signal(false);
  
  searchQuery = '';
  selectedCategory: number | null = null;

  showForm = signal(false);
  selectedProduct = signal<Product | null>(null);

  ngOnInit() {
    this.loadProducts();
    this.api.getCategories().subscribe(res => this.categories.set(res));
  }

  loadProducts() {
    this.loading.set(true);
    this.api.getProducts(this.searchQuery, this.selectedCategory ?? undefined)
      .subscribe({
        next: (res) => this.products.set(res),
        complete: () => this.loading.set(false)
      });
  }

  resetFilters() {
    this.searchQuery = '';
    this.selectedCategory = null;
    this.loadProducts();
  }


  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.api.deleteProduct(id).subscribe(() => this.loadProducts());
    }
  }

  openForm(p?: Product) {
    this.selectedProduct.set(p ?? null); // If p is null, it's an "Add" operation
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
    this.selectedProduct.set(null);
  }

  handleSave() {
    this.closeForm();
    this.loadProducts(); // Refresh the grid
  }
}
