import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule], // <--- Aggiungili qui
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  aree = [
    { id: 'penale', titolo: 'Diritto Penale', descrizione: 'Difesa tecnica in ogni grado di giudizio.' },
    { id: 'civile', titolo: 'Diritto Civile', descrizione: 'Consulenza per contratti, famiglia e successioni.' },
    { id: 'societario', titolo: 'Diritto Societario', descrizione: 'Assistenza legale per imprese e start-up.' }
  ];
}