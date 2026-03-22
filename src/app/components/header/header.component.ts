import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  // Rimosso RouterOutlet perché l'header di solito non contiene il contenuto principale delle rotte
  imports: [RouterLink, RouterLinkActive], 
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  // Uso dei Signals di Angular 21 per performance ottimali
  isScrolled = signal(false);
  isVisible = signal(true);
  private lastScrollPosition = 0;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const currentScroll = window.scrollY;

    // Logica colore tramite signal
    this.isScrolled.set(currentScroll > 50);

    // Logica visibilità tramite signal
    if (currentScroll > this.lastScrollPosition && currentScroll > 150) {
      this.isVisible.set(false);
    } else {
      this.isVisible.set(true);
    }
    
    this.lastScrollPosition = currentScroll;
  }
}