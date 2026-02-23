import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Category, Product } from '../models/inventory.models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = 'https://localhost:7260/api';

  // Products
  getProducts(search?: string, categoryId?: number) {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (categoryId) params = params.set('categoryId', categoryId.toString());
    return this.http.get<Product[]>(`${this.baseUrl}/products`, { params });
  }

  getProduct(id: number) { return this.http.get<Product>(`${this.baseUrl}/products/${id}`); }
  createProduct(p: Partial<Product>) { return this.http.post<Product>(`${this.baseUrl}/products`, p); }
  updateProduct(id: number, p: Partial<Product>) { return this.http.put(`${this.baseUrl}/products/${id}`, p); }
  deleteProduct(id: number) { return this.http.delete(`${this.baseUrl}/products/${id}`); }

  // Categories
  getCategories() { return this.http.get<Category[]>(`${this.baseUrl}/categories`); }
  createCategory(c: Partial<Category>) { return this.http.post<Category>(`${this.baseUrl}/categories`, c); }
}
