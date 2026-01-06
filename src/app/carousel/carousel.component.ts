import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Product } from '../module/caroT';
import Swiper from 'swiper';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss'],
})
export class CarouselComponent implements OnInit {
  slides: any[] = [];
  apiUrl = 'https://amazon-backend-vj.vercel.app/api/products';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadCarousel();
  }

  loadCarousel() {
    this.http.get<any>(this.apiUrl).subscribe((res) => {
      const list = Array.isArray(res) ? res : res.products;

      this.slides = list.slice(0, 5).map((p: Product) => ({
        title: p.title,
        image: p.images?.[0] || p.image_url,
        price: p.price?.current_price,
        oldPrice: p.price?.before_price,
        rating: p.reviews?.rating,
      }));

      console.log('Carousel:', this.slides);

      this.cdr.detectChanges(); // force Angular to render first

      setTimeout(() => {
        new Swiper('.mySwiper', {
          slidesPerView: 1,
          spaceBetween: 20,
          loop: true,
          autoplay: {
            delay: 2500,
            disableOnInteraction: false,
          },
          pagination: {
            el: '.swiper-pagination',
            clickable: true,
          },
          navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          },
        });
      }, 50);
    });
  }
}
