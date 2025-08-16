import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  imports: [],
  template: `
    <div class="relative">
  <!-- Toggle Button -->
  <button 
    class="p-2 bg-gray-800 text-white rounded-md"
    (click)="toggleSidebar()"
  >
    ☰
  </button>

  <!-- Overlay (dim background when sidebar open) -->
  <div 
    class="fixed inset-0 bg-black/50 transition-opacity duration-300"
    *ngIf="isOpen"
    (click)="toggleSidebar()"
  ></div>

  <!-- Sidebar -->
  <div 
    class="fixed top-0 left-0 h-full w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out"
    [class.translate-x-0]="isOpen"
    [class.-translate-x-full]="!isOpen"
  >
    <div class="p-4 font-bold text-xl border-b border-gray-700">
      Menu
    </div>
    <ul class="p-4 space-y-4">
      <li class="hover:bg-gray-700 p-2 rounded">Home</li>
      <li class="hover:bg-gray-700 p-2 rounded">About</li>
      <li class="hover:bg-gray-700 p-2 rounded">Services</li>
      <li class="hover:bg-gray-700 p-2 rounded">Contact</li>
    </ul>
  </div>
</div>
  `,
  styles: ``
})
export class Sidebar {
  isOpen = false;

  toggleSidebar() {
    this.isOpen = !this.isOpen;
  }
}
