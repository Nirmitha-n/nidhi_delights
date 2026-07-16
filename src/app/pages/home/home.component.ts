import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categoryCards, featuredProducts, galleryItems, testimonials, whyChooseUs } from '../../data/site-content';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly featuredProducts = featuredProducts;
  readonly whyChooseUs = whyChooseUs;
  readonly testimonials = testimonials;
  readonly categoryCards = categoryCards;
  readonly galleryItems = galleryItems.slice(0, 4);

  readonly carouselItems = [
    {
      title: 'Crafted for celebrations',
      description: 'Signature cookies and snacks designed for gifting, hosting, and unforgettable moments.',
      image: 'images/hero.svg',
      badge: 'New seasonal favourites'
    },
    {
      title: 'Premium gifting bundles',
      description: 'Beautifully packed treats for festive occasions and thoughtful corporate gifting.',
      image: 'images/product-gift-pack.svg',
      badge: 'Best seller'
    },
    {
      title: 'A world of textures',
      description: 'From buttery cookies to crisp wafers and indulgent dry cakes, every bite is memorable.',
      image: 'images/product-snacks.svg',
      badge: 'Signature range'
    }
  ];
}
