import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-studio',
  standalone: true,
  imports: [],
  templateUrl: './studio.component.html',
  styleUrl: './studio.component.scss'
})
export class StudioComponent {
  // Testi gestiti tramite Signals (Angular 21)
  titolo = signal('Il Nostro Studio');
  descrizione = signal(`Lo Studio Legale Marilena Voto nasce con l'obiettivo di offrire 
    un'assistenza legale d'eccellenza nel foro di Salerno. Puntiamo su un approccio 
    umano e trasparente per ogni pratica.`);
}