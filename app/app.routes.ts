import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { ProduitsPage } from './pages/produits/produits';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'produits', component: ProduitsPage },
  { path: '**', redirectTo: '' } // Redirige vers l'accueil si route non trouvée
];

