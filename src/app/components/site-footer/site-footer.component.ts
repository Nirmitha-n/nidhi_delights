import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { contactDetails } from '../../data/site-content';

@Component({
  standalone: true,
  selector: 'app-site-footer',
  imports: [CommonModule, RouterLink],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss'
})
export class SiteFooterComponent {
  readonly contactDetails = contactDetails;
}
