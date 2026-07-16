import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { galleryItems } from '../../data/site-content';

@Component({
  standalone: true,
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
  readonly galleryItems = galleryItems;
  selectedImage: string | null = null;

  openLightbox(image: string): void {
    this.selectedImage = image;
  }

  closeLightbox(): void {
    this.selectedImage = null;
  }
}
