# Bibliothèque : back-office Laravel + React (Inertia)

Gestion d'une bibliothèque : livres, catégories, rôles (admin, bibliothécaire).

## Prérequis

- PHP 8.2+ avec l'extension `pdo_pgsql`
- Composer
- Node.js 20+ et npm
- PostgreSQL

## Installation

```bash
git clone <URL_DU_DEPOT>
cd bibliotheque

composer install
npm install

cp .env.example .env        # Windows PowerShell : Copy-Item .env.example .env
php artisan key:generate
```

## Base de données

1. Créer la base dans PostgreSQL :

```sql
CREATE DATABASE bibliotheque;
```

2. Ouvrir `.env` et renseigner son propre utilisateur et mot de passe :

```env
DB_DATABASE=bibliotheque
DB_USERNAME=postgres
DB_PASSWORD=son_mot_de_passe
```

3. Créer les tables et les données de démonstration :

```bash
php artisan migrate --seed
```

## Lancer le projet

```bash
composer run dev
```

Puis ouvrir http://127.0.0.1:8000

## Comptes de démonstration

| Rôle | E-mail | Mot de passe |
|---|---|---|
| Administrateur | admin@example.com | password |
| Bibliothécaire | librarian@example.com | password |

L'administrateur peut tout faire, le bibliothécaire ne peut pas supprimer.

## Tests

Créer une base `bibliotheque_test`, puis :

```bash
php artisan test
```
