import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
   selector: 'app-root',
   standalone: true,
   imports: [CommonModule],
   templateUrl: './app.component.html',
   styleUrls: ['./app.component.css']
})
export class AppComponent {
   currentYear: number = new Date().getFullYear();

   navLinks: string[] = ['newest', 'catalogue', 'contact'];

   catalogueItems = [
     { label: 'kitchen',  image: 'https://content.codecademy.com/projects/make-a-website/lesson-4/kitchen.jpg' },
     { label: 'woodwork', image: 'https://content.codecademy.com/projects/make-a-website/lesson-4/woodwork.jpg' },
     { label: 'gifts',    image: 'https://content.codecademy.com/projects/make-a-website/lesson-4/gifts.jpg' },
     { label: 'antiques', image: 'https://content.codecademy.com/projects/make-a-website/lesson-4/antique.jpg' }
   ];

   socialLinks = [
     { name: 'Twitter',   url: 'https://twitter.com',   icon: 'https://content.codecademy.com/projects/make-a-website/lesson-4/twitter.svg' },
     { name: 'Facebook',  url: 'https://facebook.com',  icon: 'https://content.codecademy.com/projects/make-a-website/lesson-4/facebook.svg' },
     { name: 'Instagram', url: 'https://instagram.com', icon: 'https://content.codecademy.com/projects/make-a-website/lesson-4/instagram.svg' },
     { name: 'Medium',    url: 'https://medium.com',    icon: 'https://content.codecademy.com/projects/make-a-website/lesson-4/medium.svg' }
   ];

   services = [
     { title: 'Web Design', desc: 'Custom modern layouts.' },
     { title: 'Consulting', desc: 'Expert IT advice.' },
     { title: 'Support', desc: '24/7 technical help.' }
   ];
}
services = [
     { 
       title: 'Web Design', 
       desc: 'Custom modern layouts.', 
       icon: '🎨', 
       color: '#e3f2fd' // Light blue
     },
     { 
       title: 'Consulting', 
       desc: 'Expert IT advice.', 
       icon: '💡', 
       color: '#f1f8e9' // Light green
     },
     { 
       title: 'Support', 
       desc: '24/7 technical help.', 
       icon: '🛠️', 
       color: '#fff3e0' // Light orange
     }
   ];