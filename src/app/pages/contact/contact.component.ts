import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { contactDetails } from '../../data/site-content';

@Component({
  standalone: true,
  selector: 'app-contact',
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  readonly contactDetails = contactDetails;
}
