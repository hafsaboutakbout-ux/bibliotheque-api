# API REST Bibliothèque (Laravel)

TP de synthèse : gestion d'un catalogue de livres avec une API REST Laravel et une interface Web (HTML, Bootstrap, JavaScript).

## Structure

- `backend/` : API Laravel (MariaDB)
- `frontend/` : interface Web (fetch)

## Prérequis

PHP 8.3 ou plus, Composer, MariaDB (XAMPP), VS Code avec l'extension Live Server.

## Lancer le backend

```bash
cd backend
composer install
copy .env.example .env
php artisan key:generate
```

Créez la base `bibliotheque` dans phpMyAdmin, puis configurez `backend/.env` :

```
DB_CONNECTION=mariadb
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=bibliotheque
DB_USERNAME=root
DB_PASSWORD=
```

```bash
php artisan migrate
php artisan serve --port=8080
```

L'API répond sur `http://127.0.0.1:8080/api/livres`.

## Lancer le frontend

Ouvrez `frontend/index.html` avec Live Server (`http://127.0.0.1:5500`).

## Routes de l'API

| Méthode | URL | Rôle |
|---|---|---|
| GET | /api/livres | Liste des livres |
| GET | /api/livres/{id} | Un livre |
| POST | /api/livres | Création |
| PUT | /api/livres/{id} | Modification complète |
| PATCH | /api/livres/{id} | Modification partielle |
| DELETE | /api/livres/{id} | Suppression |