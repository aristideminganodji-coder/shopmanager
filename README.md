# ShopManager

## Authentification

Connexion avec `POST /auth/login` :

```json
{
  "username": "<nom-utilisateur>",
  "password": "<mot-de-passe>"
}
```

Le token JWT est envoyé dans l’en-tête `Authorization: Bearer <token>`. `GET /auth/me` renvoie les informations du compte associé au token.

## Rôles

- `proprietaire` : tous les droits, notamment la gestion des utilisateurs.
- `caissier` : opérations de vente et consultation autorisée.
- `magasinier` : gestion des produits et des mouvements de stock.
- `comptable` : consultation des rapports et données comptables.

Depuis le dossier `backend/`, définissez les identifiants initiaux dans l’environnement puis créez le compte propriétaire :

```bash
export OWNER_USERNAME="proprietaire"
export OWNER_PASSWORD="<mot-de-passe-fort>"
python -m scripts.seed_data
```

`OWNER_PASSWORD` doit contenir entre 8 et 128 caractères. `OWNER_FULL_NAME` est facultatif (valeur par défaut : `Propriétaire`). Le script ne crée aucun compte ni n'affiche de mot de passe prédéfini ; s'il existe déjà un propriétaire, il ne réinitialise pas son mot de passe.

Pour autoriser le frontend Next.js, `CORS_ORIGINS` accepte une liste d'origines séparées par des virgules. Par défaut, `http://localhost:3000` et `http://127.0.0.1:3000` sont autorisées. En production, définissez cette variable avec l'origine exacte du frontend.

La suppression d'un utilisateur via `DELETE /users/{id}` le désactive sans effacer son enregistrement ni les références dans l'historique des mouvements. Le dernier propriétaire actif ne peut pas être désactivé ou rétrogradé.

## Produits et catégories

Toutes ces routes nécessitent un token Bearer. Tous les rôles peuvent consulter le catalogue ; seul le propriétaire ou le magasinier peut le modifier.

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/products?skip=0&limit=100&category_id=1&search=jus` | Lister/rechercher les produits |
| `GET` | `/products/{id}` | Lire un produit |
| `POST` | `/products` | Créer un produit |
| `PATCH` | `/products/{id}` | Modifier un produit |
| `DELETE` | `/products/{id}` | Supprimer un produit sans mouvements de stock |
| `GET` | `/categories?skip=0&limit=100` | Lister les catégories |
| `GET` | `/categories/{id}` | Lire une catégorie |
| `POST` | `/categories` | Créer une catégorie |
| `PATCH` | `/categories/{id}` | Modifier une catégorie |
| `DELETE` | `/categories/{id}` | Supprimer une catégorie sans produits |

Une catégorie utilisée par des produits ne peut pas être supprimée. Les suppressions impossibles et les noms déjà utilisés répondent avec une erreur `409 Conflict`.

## Mouvements de stock

Un produit est créé avec un stock initial de `0`. Le stock ne se modifie pas via les routes produits : toutes les entrées/sorties passent par ces mouvements afin de conserver un historique.

| Méthode | Route | Description |
|---|---|---|
| `POST` | `/stock/movements` | Enregistrer une entrée ou une sortie |
| `GET` | `/stock/movements?product_id=1&movement_type=sortie` | Consulter l’historique filtré |
| `GET` | `/stock/movements/{id}` | Lire un mouvement |

Exemple de demande `POST /stock/movements` :

```json
{
  "product_id": 1,
  "movement_type": "entree",
  "quantity": 12,
  "note": "Réception fournisseur"
}
```

Le propriétaire et le magasinier peuvent enregistrer des entrées et sorties. Le caissier peut enregistrer des sorties. Une sortie supérieure au stock disponible est refusée.