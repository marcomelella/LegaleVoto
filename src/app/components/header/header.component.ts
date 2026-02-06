import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isScrolled = false;
  isVisible = true; // Nuova variabile per la visibilità
  private lastScrollPosition = 0;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const currentScroll = window.scrollY;

    // 1. Logica colore (Trasparente/Scuro)
    this.isScrolled = currentScroll > 50;

    // 2. Logica visibilità (Mostra/Nascondi)
    if (currentScroll > this.lastScrollPosition && currentScroll > 150) {
      this.isVisible = false; // Sto scendendo: nascondi
    } else {
      this.isVisible = true;  // Sto salendo: mostra
    }
    
    this.lastScrollPosition = currentScroll;
  }
}