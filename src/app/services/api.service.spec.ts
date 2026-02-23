import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApiService } from './api.service';
import { Product } from '../models/inventory.models';
import { versionInterceptor } from '../interceptors/api-version.interceptor';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ApiService,
        provideHttpClient(withInterceptors([versionInterceptor])),         
        provideHttpClient(),
        provideHttpClientTesting() 
      ]
    });

    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should include api-version=1 in the GET products request', () => {
    const mockProducts: Product[] = [
      { 
        id: 1, 
        name: 'Cellular Phone', 
        sku: 'PH-001-5678', 
        price: 500, 
        quantity: 10, 
        categoryId: 5, 
        description: 'Mobile phone', 
        createdAt: new Date() as any 
      }
    ];

    service.getProducts().subscribe((products) => {
      expect(products[0].name).toBe('Cellular Phone');
    });

    const req = httpMock.expectOne((request) => request.method === 'GET' 
    && request.url.includes('/api/products') && request.params.get('api-version') === '1');
    
    req.flush(mockProducts); 
  });
});
