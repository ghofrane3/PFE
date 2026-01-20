export class Produit {
  id: number;
  nom: string;
  description: string;
  prix: number;
  categorie: string; // 'homme', 'femme', 'enfant'
  taille: string[]; // ['S', 'M', 'L', 'XL']
  couleur: string[];
  imageUrl: string;
  enStock: boolean;
  enPromotion?: boolean;
  prixPromo?: number;

  constructor(
    id: number,
    nom: string,
    description: string,
    prix: number,
    categorie: string,
    taille: string[],
    couleur: string[],
    imageUrl: string,
    enStock: boolean
  ) {
    this.id = id;
    this.nom = nom;
    this.description = description;
    this.prix = prix;
    this.categorie = categorie;
    this.taille = taille;
    this.couleur = couleur;
    this.imageUrl = imageUrl;
    this.enStock = enStock;
  }
}
