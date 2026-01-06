import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss'],
})
export class ProductDashboardComponent implements OnInit {
  products: any[] = [];

  apiUrl = 'https://amazon-backend-vj.vercel.app/api/products';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.http.get<any>(this.apiUrl).subscribe({
      next: (res) => {
        const list = Array.isArray(res) ? res : res.products;

        this.products = list.map((item: any) => ({
          ...item,
          price: item.final_price,
          originalPrice: item.initial_price,

           discount: item.initial_price
    ? Math.round(((item.initial_price - item.final_price) / item.initial_price) * 100)
    : 0
        }));

        console.log('Mapped:', this.products);
      },

      error: (err) => console.error('API Error:', err),
    });
  }

  

  // getProducts() {
  //   this.http.get<any>(this.apiUrl).subscribe({
  //     next: (res) => {
  //       this.products = Array.isArray(res) ? res : res.products;
  //       console.log('Fetched:', this.products);
  //     },
  //     error: (err) => console.error('API Error:', err),
  //   });
  // }
}
