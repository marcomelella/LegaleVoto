import { Component } from '@angular/core';
// Importa RouterOutlet per abilitare la visualizzazione delle rotte
import { RouterOutlet } from '@angular/router'; 
// Importa il tuo HeaderComponent per usarlo nel template
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from "./components/footer/footer.component";

@Component({
  selector: 'app-root',
  standalone: true,
  // Aggiungi entrambi all'array imports
  imports: [RouterOutlet, HeaderComponent, FooterComponent], 
  template: `
    <app-header></app-header> 

<router-outlet></router-outlet> 

<app-footer></app-footer>
  `
})
export class AppComponent {
  title = 'studio-legale-app';
}