# CAN 2025 Hub Project

A full-stack application for managing the Africa Cup of Nations 2025 event in Morocco, built with Next.js (TypeScript) frontend and Laravel (PHP) backend.

## Project Structure

```
can2025hubprojectmain4/
├── app/                    # Next.js app directory
├── components/             # React components
├── lib/                    # Utilities and API client
├── public/                 # Static assets
├── backend/                # Laravel backend
│   ├── app/
│   │   ├── Filament/       # Filament admin panel resources
│   │   ├── Http/
│   │   │   └── Controllers/
│   │   │       ├── Api/    # API controllers
│   │   │       └── Auth/   # Authentication controllers
│   │   └── Models/         # Eloquent models
│   ├── database/
│   │   └── migrations/     # Database migrations
│   ├── routes/
│   │   ├── api.php         # API routes
│   │   └── web.php         # Web routes
│   └── config/             # Configuration files
└── README.md
```

## Features

### Frontend (Next.js)
- Modern React components with TypeScript
- Responsive design with Tailwind CSS
- Admin dashboard
- Image handling with fallbacks
- API integration utilities

### Backend (Laravel)
- RESTful API with Laravel
- Laravel Sanctum for token-based authentication
- Filament admin panel for content management
- CORS configuration for frontend access
- Item CRUD operations

## Prerequisites

- **PHP** >= 8.2
- **Composer** (PHP package manager)
- **Node.js** >= 18.x
- **pnpm** or **npm** (package manager)
- **MySQL** or **PostgreSQL** database
- **Git**

## Installation

### 1. Backend Setup (Laravel)

#### Install Dependencies

```bash
cd backend
composer install
```

#### Environment Configuration

```bash
cp .env.example .env
php artisan key:generate
```

Edit `.env` file and configure your database:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=can2025_hub
DB_USERNAME=root
DB_PASSWORD=your_password

FRONTEND_URL=http://localhost:3000
SANCTUM_STATEFUL_DOMAINS=localhost:3000,127.0.0.1:3000
```

#### Database Setup

```bash
php artisan migrate
php artisan db:seed
```

This will:
- Create all necessary database tables
- Create an admin user (email: `admin@can2025.com`, password: `password`)

#### Start Laravel Server

```bash
php artisan serve
```

The backend will be available at `http://localhost:8000`

### 2. Frontend Setup (Next.js)

#### Install Dependencies

```bash
# From project root
pnpm install
# or
npm install
```

#### Environment Configuration

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_API_TOKEN=
```

#### Start Development Server

```bash
pnpm dev
# or
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Creating an Admin User

### Option 1: Using Database Seeder (Already Done)

The seeder creates a default admin user:
- **Email**: `admin@can2025.com`
- **Password**: `password`

### Option 2: Using Tinker

```bash
cd backend
php artisan tinker
```

Then run:

```php
$user = App\Models\User::create([
    'name' => 'Admin',
    'email' => 'admin@can2025.com',
    'password' => Hash::make('password'),
    'email_verified_at' => now(),
]);
```

## Generating an API Token

### Option 1: Using the API Endpoint (After Authentication)

1. Log in to the Filament admin panel at `http://localhost:8000/admin`
2. Use the API token generation endpoint (requires authentication)

### Option 2: Using Tinker (Recommended for Development)

```bash
cd backend
php artisan tinker
```

Then run:

```php
$user = App\Models\User::first();
$token = $user->createToken('api-token')->plainTextToken;
echo $token;
```

Copy the token and add it to your `.env.local`:

```env
NEXT_PUBLIC_API_TOKEN=your_token_here
```

### Option 3: Using a Custom Route (For Testing)

You can create a temporary route in `routes/web.php`:

```php
Route::get('/generate-token', function () {
    $user = App\Models\User::first();
    $token = $user->createToken('api-token')->plainTextToken;
    return ['token' => $token];
})->middleware('auth');
```

## Accessing the Admin Panel

### Filament Admin Panel (Laravel)

- **URL**: `http://localhost:8000/admin`
- **Email**: `admin@can2025.com`
- **Password**: `password`

The Filament admin panel provides a full CRUD interface for managing Items.

### Next.js Admin Dashboard

- **URL**: `http://localhost:3000/admin`
- **Items Management**: `http://localhost:3000/admin/items`

The Next.js admin dashboard includes a custom items management interface that connects to the Laravel API.

## API Endpoints

### Public Endpoints

- `GET /api/items` - Get all items
- `GET /api/items/{id}` - Get a single item

### Protected Endpoints (Require Authentication)

- `POST /api/items` - Create a new item
- `PUT /api/items/{id}` - Update an item
- `DELETE /api/items/{id}` - Delete an item
- `POST /api/token/generate` - Generate a new API token
- `POST /api/token/revoke` - Revoke the current token

### Authentication

Protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer your_token_here
```

## Item Model

The Item model has the following fields:

- `id` (integer, auto-increment)
- `title` (string, required)
- `content` (text, nullable)
- `image` (string, URL or path, nullable)
- `created_at` (timestamp)
- `updated_at` (timestamp)

## Frontend API Integration

The frontend includes a complete API client in `lib/api.ts`:

```typescript
import { getItems, createItem, updateItem, deleteItem } from '@/lib/api'

// Get all items
const response = await getItems()

// Create an item
const newItem = await createItem({
  title: 'My Item',
  content: 'Item content',
  image: 'https://example.com/image.jpg'
})

// Update an item
const updated = await updateItem(1, { title: 'Updated Title' })

// Delete an item
await deleteItem(1)
```

## Image Handling

The frontend includes proper image handling with:

- Next.js `<Image />` component for optimized images
- Fallback handling for broken images
- Placeholder images when images fail to load

All logo/image paths have been fixed to use existing placeholder images with proper error handling.

## CORS Configuration

CORS is configured in `backend/config/cors.php` to allow requests from the Next.js frontend. The allowed origin is set via the `FRONTEND_URL` environment variable.

## Development Commands

### Backend

```bash
cd backend

# Run migrations
php artisan migrate

# Run migrations with seeders
php artisan migrate --seed

# Start development server
php artisan serve

# Clear cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear

# Install Filament
php artisan filament:install --panels
```

### Frontend

```bash
# Development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

## Production Deployment

### Backend

1. Set `APP_ENV=production` and `APP_DEBUG=false` in `.env`
2. Run `php artisan config:cache`
3. Run `php artisan route:cache`
4. Ensure proper database configuration
5. Set up proper CORS origins for production domain

### Frontend

1. Set `NEXT_PUBLIC_API_URL` to your production API URL
2. Set `NEXT_PUBLIC_API_TOKEN` to your production API token
3. Run `pnpm build`
4. Deploy the `.next` folder to your hosting service

## Troubleshooting

### CORS Issues

If you encounter CORS errors:
1. Check `FRONTEND_URL` in backend `.env`
2. Verify `SANCTUM_STATEFUL_DOMAINS` includes your frontend URL
3. Clear Laravel cache: `php artisan config:clear`

### Authentication Issues

1. Verify your API token is correct in `.env.local`
2. Check that the token hasn't expired
3. Generate a new token if needed

### Database Issues

1. Ensure database credentials are correct in `.env`
2. Run migrations: `php artisan migrate:fresh --seed`
3. Check database connection: `php artisan tinker` then `DB::connection()->getPdo()`

## Important Notes

- The default admin password should be changed in production
- API tokens should be stored securely and rotated regularly
- Images should be stored in a proper storage service (S3, etc.) for production
- Database backups should be configured for production

## License

This project is for the CAN 2025 Hub event management system.

## Support

For issues or questions, please refer to the Laravel and Next.js documentation:
- [Laravel Documentation](https://laravel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Filament Documentation](https://filamentphp.com/docs)

#   c a n - 2 0 2 5 - p r o j e t  
 