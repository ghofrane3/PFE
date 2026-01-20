import { Injectable } from '@angular/core';
import { Produit } from '../models/produit';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  private produits: Produit[] = [
    new Produit(
      1,
      'T-Shirt Blanc',
      'T-shirt en coton 100%',
      29.99,
      'homme',
      ['S', 'M', 'L', 'XL'],
      ['Blanc', 'Noir', 'Bleu'],
      'https://placehold.co/400x300/ecf0f1/2c3e50?text=T-Shirt+Blanc',
      true
    ),
    new Produit(
      2,
      'Robe d\'été',
      'Robe légère pour l\'été',
      49.99,
      'femme',
      ['S', 'M', 'L'],
      ['Rouge', 'Rose', 'Blanc'],
      'https://placehold.co/400x300/fadbd8/2c3e50?text=Robe+d%27été',
      true
    ),
    new Produit(
      3,
      'Jean Slim',
      'Jean moderne coupe slim',
      79.99,
      'homme',
      ['30', '32', '34', '36'],
      ['Bleu', 'Noir'],
      'https://placehold.co/400x300/d6eaf8/2c3e50?text=Jean+Slim',
      true
    ),
    new Produit(
      4,
      'Pull en laine',
      'Pull chaud pour l\'hiver',
      89.99,
      'femme',
      ['S', 'M', 'L'],
      ['Gris', 'Marron', 'Noir'],
      'https://placehold.co/400x300/f2d7d5/2c3e50?text=Pull+Laine',
      true
    ),
    new Produit(
      5,
      'Veste en cuir',
      'Veste en cuir véritable',
      199.99,
      'homme',
      ['M', 'L', 'XL'],
      ['Noir', 'Marron'],
      'https://placehold.co/400x300/1c2833/ffffff?text=Veste+Cuir',
      false
    ),
    new Produit(
      6,
      'Jupe plissée',
      'Jupe élégante pour le bureau',
      59.99,
      'femme',
      ['XS', 'S', 'M'],
      ['Noir', 'Bleu marine', 'Gris'],
      'https://placehold.co/400x300/e8daef/2c3e50?text=Jupe+Plissée',
      true
    )
  ];

  constructor() {}

  // Récupérer tous les produits
  getProduits(): Produit[] {
    return this.produits;
  }

  // Récupérer un produit par ID
  getProduitById(id: number): Produit | undefined {
    return this.produits.find(p => p.id === id);
  }

  // Filtrer par catégorie
  getProduitsParCategorie(categorie: string): Produit[] {
    return this.produits.filter(p => p.categorie === categorie);
  }

  // Produits en promotion
  getProduitsEnPromotion(): Produit[] {
    return this.produits.filter(p => p.enPromotion);
  }

  // Produits en stock
  getProduitsEnStock(): Produit[] {
    return this.produits.filter(p => p.enStock);
  }
}