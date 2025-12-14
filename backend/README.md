# CAN 2025 Hub Backend API

Laravel backend for the CAN 2025 Hub project.

## Quick Start

1. **Install dependencies:**
   ```bash
   composer install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

3. **Configure database in `.env`:**
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=can2025_hub
   DB_USERNAME=root
   DB_PASSWORD=your_password
   ```

4. **Run migrations:**
   ```bash
   php artisan migrate --seed
   ```

5. **Start server:**
   ```bash
   php artisan serve
   ```

## Admin Access

- URL: `http://localhost:8000/admin`
- Email: `admin@can2025.com`
- Password: `password`

## Generate API Token

```bash
php artisan tinker
```

```php
$user = App\Models\User::first();
$token = $user->createToken('api-token')->plainTextToken;
echo $token;
```

Copy the token to your frontend `.env.local`:
```
NEXT_PUBLIC_API_TOKEN=your_token_here
```

## API Endpoints

- `GET /api/items` - List all items
- `GET /api/items/{id}` - Get single item
- `POST /api/items` - Create item (protected)
- `PUT /api/items/{id}` - Update item (protected)
- `DELETE /api/items/{id}` - Delete item (protected)

## Filament Admin

The Filament admin panel is available at `/admin` and provides a full CRUD interface for managing Items.

