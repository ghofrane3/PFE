import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../../services/produit.service';
import { Produit } from '../../models/produit';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-produits',
  templateUrl: './produits.html',
  styleUrls: ['./produits.css'],
  imports: [CommonModule, FormsModule, RouterModule] // Ajout des imports
})
export class ProduitsPage implements OnInit {
  produits: Produit[] = [];
  produitsFiltres: Produit[] = [];
  categories = ['Tous', 'Homme', 'Femme'];
  triOptions = ['Prix croissant', 'Prix décroissant', 'Nom A-Z'];
  
  categorieSelectionnee = 'Tous';
  triSelectionne = 'Nom A-Z';
  recherche = '';

  constructor(private produitService: ProduitService) {}

  ngOnInit() {
    this.produits = this.produitService.getProduits();
    this.produitsFiltres = [...this.produits];
  }

  filtrerProduits() {
    let resultats = [...this.produits];

    // Filtre par catégorie
    if (this.categorieSelectionnee !== 'Tous') {
      resultats = resultats.filter(p => 
        p.categorie.toLowerCase() === this.categorieSelectionnee.toLowerCase()
      );
    }

    // Filtre par recherche
    if (this.recherche) {
      const searchLower = this.recherche.toLowerCase();
      resultats = resultats.filter(p =>
        p.nom.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
      );
    }

    // Tri
    switch (this.triSelectionne) {
      case 'Prix croissant':
        resultats.sort((a, b) => a.prix - b.prix);
        break;
      case 'Prix décroissant':
        resultats.sort((a, b) => b.prix - a.prix);
        break;
      case 'Nom A-Z':
        resultats.sort((a, b) => a.nom.localeCompare(b.nom));
        break;
    }

    this.produitsFiltres = resultats;
  }

  onCategorieChange(categorie: string) {
    this.categorieSelectionnee = categorie;
    this.filtrerProduits();
  }

  onTriChange(tri: string) {
    this.triSelectionne = tri;
    this.filtrerProduits();
  }

  onRechercheChange() {
    this.filtrerProduits();
  }

  ajouterAuPanier(produit: Produit) {
    // À implémenter plus tard
    alert(`Ajouté au panier : ${produit.nom}`);
  }

  voirDetails(id: number) {
    console.log('Voir détails du produit:', id);
    // Navigation vers la page détail (à implémenter)
  }

  reinitialiserFiltres() {
    this.categorieSelectionnee = 'Tous';
    this.triSelectionne = 'Nom A-Z';
    this.recherche = '';
    this.produitsFiltres = [...this.produits];
  }
  // Ajouter cette méthode dans la classe ProduitsPage

getCouleurCode(couleur: string): string {
  const couleursMap: {[key: string]: string} = {
    'blanc': '#ffffff',
    'noir': '#000000',
    'bleu': '#3498db',
    'rouge': '#e74c3c',
    'rose': '#fd79a8',
    'gris': '#95a5a6',
    'marron': '#8b4513',
    'bleu marine': '#2c3e50',
    'vert': '#27ae60',
    'jaune': '#f1c40f',
    'orange': '#e67e22',
    'violet': '#9b59b6'
  };
  
  return couleursMap[couleur.toLowerCase()] || '#cccccc';
}
}
