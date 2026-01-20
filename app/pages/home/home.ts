import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../../services/produit.service';
import { Produit } from '../../models/produit';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [CommonModule, RouterModule], // Ajout des imports
  providers: [DecimalPipe] // Ajout du DecimalPipe pour le formatage des nombres
})
export class HomePage implements OnInit {
  produitsPopulaires: Produit[] = [];
  produitsPromo: Produit[] = [];
  categories = [
    { nom: 'Homme', image: 'https://placehold.co/400x300/3498db/ffffff?text=Homme', count: 0 },
    { nom: 'Femme', image: 'https://placehold.co/400x300/e74c3c/ffffff?text=Femme', count: 0 },
    { nom: 'Enfant', image: 'https://placehold.co/400x300/2ecc71/ffffff?text=Enfant', count: 0 }
  ];

  constructor(
    private produitService: ProduitService,
    private decimalPipe: DecimalPipe // Injection du DecimalPipe
  ) {}

  ngOnInit() {
    // Récupérer 4 produits au hasard pour la page d'accueil
    const tousProduits = this.produitService.getProduits();
    this.produitsPopulaires = [...tousProduits].slice(0, 4);
    
    // Simuler des produits en promotion
    this.produitsPromo = tousProduits.slice(2, 6);
    this.produitsPromo.forEach(p => {
      p.enPromotion = true;
      p.prixPromo = p.prix * 0.8; // 20% de réduction
    });

    // Compter les produits par catégorie
    this.categories.forEach(cat => {
      const produitsCat = this.produitService.getProduitsParCategorie(cat.nom.toLowerCase());
      cat.count = produitsCat.length;
    });
  }

  getPrixPromo(prixOriginal: number): string {
    const prixPromo = prixOriginal * 0.8;
    return this.decimalPipe.transform(prixPromo, '1.2-2') || prixPromo.toFixed(2);
  }

  voirProduit(id: number) {
    console.log('Voir produit:', id);
    // Navigation vers la page détail (à implémenter)
  }
}

