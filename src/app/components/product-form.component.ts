import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Product, Category } from '../models/inventory.models';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4 bg-white p-6 rounded shadow-lg max-w-md mx-auto">
      <h2 class="text-xl font-bold mb-4">{{editId ? 'Edit' : 'Add'}} Product</h2>
      
      <div>
        <label class="block text-sm font-medium">Name</label>
        <input formControlName="name" class="w-full border p-2 rounded" />
        @if(form.get('name')?.invalid && form.get('name')?.touched){
           <small class="text-red-500">Name is required (min 3 chars)</small>
        }
      </div>

      <div class="mb-4">
        <label class="block text-sm font-medium">Description</label>
        <textarea 
            formControlName="description" 
            placeholder="Enter product details, specifications, etc..." 
            rows="3"
            class="w-full border p-2 rounded"
        ></textarea>
      </div>

      <div class="mb-4">
        <label class="block text-sm font-medium">SKU (Stock Keeping Unit)</label>
        <input 
            formControlName="sku" 
            placeholder="e.g. ELEC-001-X" 
            class="w-full border-2 p-2 rounded"
            [class.border-red-500]="form.get('sku')?.invalid && form.get('sku')?.touched"
        />
        @if(form.get('sku')?.invalid && form.get('sku')?.touched) {
            <p class="text-xs text-red-500 mt-1">SKU is required to track inventory.</p>
        }
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium">Price</label>
          <input type="number" formControlName="price" class="w-full border p-2 rounded" />
        </div>
        <div>
          <label class="block text-sm font-medium">Quantity</label>
          <input type="number" formControlName="quantity" class="w-full border p-2 rounded" />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium">Category</label>
        <select formControlName="categoryId" class="w-full border p-2 rounded">
            <option [ngValue]="null" disabled>Select a Category</option>
            @for (cat of categories; track cat.id) {
            <!-- [ngValue] preserves the number type -->
            <option [ngValue]="cat.id">{{cat.name}}</option>
            }
        </select>
      </div>

      <div class="flex justify-end gap-2 pt-4">
        <button type="button" (click)="onCancel.emit()" class="px-4 py-2 border rounded">Cancel</button>
        <button type="submit" [disabled]="form.invalid" 
                class="bg-emerald-500 text-white px-4 py-2 rounded disabled:opacity-50">Save</button>
      </div>
    </form>
  `
})
export class ProductFormComponent {
  private fb = inject(FormBuilder);
  private api = inject(ApiService);

  @Input() categories: Category[] = [];
  @Input() set product(p: Product | null) {
    if (p) {
        this.editId = p.id;
        this.form.patchValue(p);
    } else {
        this.editId = null;
        this.form.reset({ price: 0, quantity: 0 });
    }
  }
  @Output() onSave = new EventEmitter<void>();
  @Output() onCancel = new EventEmitter<void>();

  editId: number | null = null;

  form = this.fb.group({
  name: ['', [Validators.required, Validators.minLength(3)]],
  description: [''], 
  sku: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(50)]],
  price: [0, [Validators.required, Validators.min(0.01)]],
  quantity: [0, [Validators.required, Validators.min(0)]],
  categoryId: [null as any, Validators.required]
});

  onSubmit() {
    if (this.form.invalid) return;
    const request = this.editId 
      ? this.api.updateProduct(this.editId, this.form.value as any)
      : this.api.createProduct(this.form.value as any);

    request.subscribe(() => this.onSave.emit());
  }
}
