# Setup Guide - CAN 2025 Hub Project

This guide will walk you through setting up both the frontend and backend of the CAN 2025 Hub project.

## Prerequisites Checklist

- [ ] PHP >= 8.2 installed
- [ ] Composer installed
- [ ] Node.js >= 18.x installed
- [ ] pnpm or npm installed
- [ ] MySQL or PostgreSQL database server running
- [ ] Git installed

## Step-by-Step Setup

### Step 1: Backend Setup (Laravel)

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install PHP dependencies:**
   ```bash
   composer install
   ```
   
   If you don't have Composer installed, download it from [getcomposer.org](https://getcomposer.org/)

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Generate application key:**
   ```bash
   php artisan key:generate
   ```

5. **Configure database in `.env`:**
   
   Open `backend/.env` and update these lines:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=can2025_hub
   DB_USERNAME=root
   DB_PASSWORD=your_password_here
   
   FRONTEND_URL=http://localhost:3000
   SANCTUM_STATEFUL_DOMAINS=localhost:3000,127.0.0.1:3000
   ```

6. **Create the database:**
   
   In MySQL:
   ```sql
   CREATE DATABASE can2025_hub;
   ```

7. **Run migrations and seeders:**
   ```bash
   php artisan migrate --seed
   ```
   
   This creates:
   - All database tables
   - An admin user (email: `admin@can2025.com`, password: `password`)

8. **Start the Laravel server:**
   ```bash
   php artisan serve
   ```
   
   The backend will be available at `http://localhost:8000`

### Step 2: Generate API Token

1. **Open Laravel Tinker:**
   ```bash
   cd backend
   php artisan tinker
   ```

2. **Generate the token:**
   ```php
   $user = App\Models\User::first();
   $token = $user->createToken('api-token')->plainTextToken;
   echo $token;
   ```

3. **Copy the token** (you'll need it for the frontend)

### Step 3: Frontend Setup (Next.js)

1. **Navigate to project root:**
   ```bash
   cd ..  # If you're in the backend directory
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Create environment file:**
   
   Create `.env.local` in the project root:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   NEXT_PUBLIC_API_TOKEN=your_token_from_step_2
   ```

4. **Start the development server:**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```
   
   The frontend will be available at `http://localhost:3000`

## Verification

### Test Backend

1. **Check API health:**
   - Visit: `http://localhost:8000`
   - Should see: `{"message":"CAN 2025 Hub API","version":"1.0.0"}`

2. **Test API endpoint:**
   - Visit: `http://localhost:8000/api/items`
   - Should see: `{"success":true,"data":[]}`

3. **Access Filament admin:**
   - Visit: `http://localhost:8000/admin`
   - Login with: `admin@can2025.com` / `password`

### Test Frontend

1. **Check homepage:**
   - Visit: `http://localhost:3000`
   - Should see the CAN 2025 Hub homepage

2. **Check admin items page:**
   - Visit: `http://localhost:3000/admin/items`
   - Should see the items management interface

## Common Issues

### Composer Not Found

**Windows:**
- Download Composer from [getcomposer.org](https://getcomposer.org/download/)
- Or use: `php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"`

**Mac/Linux:**
```bash
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
```

### Database Connection Error

1. Check database credentials in `backend/.env`
2. Ensure MySQL/PostgreSQL is running
3. Verify database exists: `SHOW DATABASES;` in MySQL

### CORS Errors

1. Check `FRONTEND_URL` in `backend/.env`
2. Clear Laravel config cache:
   ```bash
   cd backend
   php artisan config:clear
   ```

### API Token Not Working

1. Verify token is correct in `.env.local`
2. Generate a new token using tinker
3. Check token hasn't been revoked

### Images Not Loading

- All image paths have been fixed to use placeholder images
- Images will show fallback text if they fail to load
- Check browser console for any 404 errors

## Next Steps

1. **Change default admin password** in production
2. **Add real images** to the `public/images/` directory
3. **Configure production environment variables**
4. **Set up database backups**
5. **Configure proper image storage** (S3, etc.) for production

## Development Workflow

1. **Backend changes:**
   - Make changes in `backend/app/`
   - Test API endpoints
   - Update migrations if needed

2. **Frontend changes:**
   - Make changes in `app/` or `components/`
   - Test in browser
   - API calls are handled in `lib/api.ts`

3. **Database changes:**
   - Create migration: `php artisan make:migration create_table_name`
   - Run migration: `php artisan migrate`

## Useful Commands

### Backend
```bash
php artisan migrate              # Run migrations
php artisan migrate:fresh --seed # Reset database
php artisan tinker              # Interactive shell
php artisan route:list          # List all routes
php artisan config:clear        # Clear config cache
```

### Frontend
```bash
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm lint         # Run linter
```

## Support

For more information, see:
- [Main README.md](./README.md)
- [Backend README.md](./backend/README.md)
- [Laravel Documentation](https://laravel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)

