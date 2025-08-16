// header.ts
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  template: `
    <!-- Header Section -->
    <div class="relative h-64 w-full flex items-center justify-center bg-[#242423]">
      <!-- Menu Button -->
      <button 
        class="absolute left-0 top-1/2 pl-20 -translate-y-1/2 p-2 text-white rounded-md z-20 text-[24px] hover:font-bold"
        (click)="toggleSidebar()"
      >
        ☰
      </button>

      <!-- Logo -->
      <img src="assets/img/logo-inv.png" alt="Header Image" class="h-48 w-auto" />

      <!-- Overlay (click to close) -->
      <div 
        class="fixed inset-0 bg-black/50 transition-opacity duration-300"
        *ngIf="isSidebarOpen()"
        (click)="closeSidebar()"
      ></div>

      <!-- Sidebar -->
      <div 
        class="fixed top-0 left-0 flex flex-col h-full w-[400px] bg-[#333533] text-[#E8EDDF] transform transition-transform duration-300 ease-in-out z-30 shadow-md"
        [class.translate-x-0]="isSidebarOpen()"
        [class.-translate-x-full]="!isSidebarOpen()"
      >
       <!-- Sidebar Inner -->
        <div class="relative pl-16">
          <!-- Close button -->
          <button 
            class="absolute right-4 top-24 pr-10 text-[36px] hover:font-bold"
            (click)="closeSidebar()"
          >
            ×
          </button>

          <!-- Navigation Items -->
          <ul class="font-sans text-[16px] space-y-6 mt-28">
            <li class="font-bold p-2 rounded">HOME</li>
            <li class="hover:font-semibold p-2 rounded">LISTINGS</li>
            <li class="hover:font-semibold p-2 rounded">LET'S MOVE</li>
            <li class="hover:font-semibold p-2 rounded">ABOUT US</li>
          </ul>
        </div>
        
      </div>
    </div>

    <!-- Gradient Fade into Home -->
    <!-- <div class="h-32 w-full flex items-center justify-center bg-gradient-to-b from-[rgba(36,36,35,1)] to-[rgba(232,237,223,0)]"> 
    </div> -->
  `,
  styles: ``
})
export class Header {
  isSidebarOpen = signal(false);

  toggleSidebar() {
    this.isSidebarOpen.update(open => !open);
  }

  closeSidebar() {
    this.isSidebarOpen.set(false);
  }
}
