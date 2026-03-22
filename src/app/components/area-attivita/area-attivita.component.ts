import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AreaAttivita {
  titolo: string;
  descrizione: string;
  icona: string; // Useremo delle icone semplici o emoji per ora
}

@Component({
  selector: 'app-aree-attivita',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './area-attivita.component.html',
  styleUrls: ['./area-attivita.component.scss']
})
export class AreeAttivitaComponent {
  // Usiamo un Signal per gestire la lista delle attività
  aree = signal<AreaAttivita[]>([
    {
      titolo: 'Diritto Civile',
      descrizione: 'Assistenza completa in materia di contratti, obbligazioni e responsabilità civile.',
      icona: '⚖️'
    },
    {
      titolo: 'Diritto di Famiglia',
      descrizione: 'Separazioni, divorzi, tutela dei minori e successioni con approccio empatico.',
      icona: '🏠'
    },
    {
      titolo: 'Infortunistica Stradale',
      descrizione: 'Gestione integrale del risarcimento danni da incidenti stradali e responsabilità medica.',
      icona: '🚗'
    },
    {
      titolo: 'Recupero Crediti',
      descrizione: 'Azioni tempestive per la tutela del credito e procedure esecutive.',
      icona: '💼'
    }
  ]);
}