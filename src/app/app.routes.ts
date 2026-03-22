import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { StudioComponent } from './components/studio/studio.component';
import { AreeAttivitaComponent } from './components/area-attivita/area-attivita.component';
import { ContattiComponent } from './components/contatti/contatti.component';

// Assicurati che ci sia la parola chiave 'export' davanti a 'const routes'
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'studio', component: StudioComponent },
  { path: 'area-attivita', component: AreeAttivitaComponent },
  { path: 'contatti', component: ContattiComponent },
  { path: '**', redirectTo: '' }
];