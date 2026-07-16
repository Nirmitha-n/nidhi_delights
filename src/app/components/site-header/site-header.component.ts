import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-site-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss'
})
export class SiteHeaderComponent {
  menuOpen = false;

  navItems = [
    { label: 'Home', route: '/' },
    { label: 'About Us', route: '/about' },
    { label: 'Products', route: '/products' },
    { label: 'Gallery', route: '/gallery' },
    { label: 'Contact', route: '/contact' }
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
