import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { aboutHighlights, values } from '../../data/site-content';

@Component({
  standalone: true,
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly aboutHighlights = aboutHighlights;
  readonly values = values;
}
