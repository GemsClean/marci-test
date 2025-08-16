import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-gallery',
  imports: [],
  template: `
    <p>
      gallery works!
    </p>
  `,
  styles: ``
})
export class Gallery {
  @ViewChild('gallery') gallery!: ElementRef;

  galleryImages = [
    'assets/img/gallery-1.jpg',
    'assets/img/gallery-2.jpg',
    'assets/img/gallery-3.jpg',
    'assets/img/gallery-4.jpg',
    'assets/img/gallery-5.jpg',
    'assets/img/gallery-6.jpg',
    'assets/img/gallery-7.jpg'
  ];

  scrollGallery(direction: 'left' | 'right') {
    const el = this.gallery.nativeElement;
    const scrollAmount = 300;
    if (direction === 'left') {
      el.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  }
}
