# ShopManager

## Authentification

Connexion avec `POST /auth/login` :

```json
{
  "username": "admin",
  "password": "ChangeMe123!"
}
```

Le token JWT est envoyé dans l’en-tête `Authorization: Bearer <token>`.

## Rôles

- `owner` : tous les droits, notamment la gestion des utilisateurs.
- `cashier` : opérations de vente et consultation autorisée.
- `stock_manager` : gestion des produits et des mouvements de stock.
- `accountant` : consultation des rapports et données comptables.

Depuis le dossier `backend/`, crée le compte propriétaire initial avec :

```bash
python -m scripts.seed_data
```

Le compte `admin` est créé seulement s'il n'existe encore aucun propriétaire.
Si un propriétaire existe déjà, ce script ne réinitialise pas son mot de passe.