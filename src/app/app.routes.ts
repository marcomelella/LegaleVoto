import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },                // Home
  { path: 'chi-siamo', component: HomeComponent },    // Lo Studio
  { path: 'aree-attivita', component: HomeComponent },    // Aree
  { path: 'contatti', component: HomeComponent },     // Contatti
];