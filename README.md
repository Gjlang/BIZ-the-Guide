<h1 align="center">Bizz The Guide</h1>

<p align="center"><strong>Where Business Finds Its Way.</strong></p>

<p align="center">
<img src="https://img.shields.io/badge/Laravel-12-5B1729" alt="Laravel 12">
<img src="https://img.shields.io/badge/PHP-8.2%2B-5B1729" alt="PHP 8.2+">
<img src="https://img.shields.io/badge/React-18-5B1729" alt="React 18">
<img src="https://img.shields.io/badge/license-private-D4AF6A" alt="Private license">
</p>

## About Bizz The Guide

Bizz The Guide is a private community website for businesses. Members join, verify their email and list their company, then use:

- **Directory:** search and filter companies, then shortlist them one by one or in bulk.
- **Networking:** send, accept and decline connection requests.
- **News:** read articles written by the admins.
- **Grants:** filter and save grants, and get a reminder email before the deadline.
- **Events:** register for events.

Admins manage all content in a [Filament panel](#admin-panel) at `/admin`.

## Built With

| Layer | Tools |
|---|---|
| Backend | Laravel 12, PHP 8.2+, MySQL |
| Frontend | Inertia 2, React 18, Tailwind CSS 4, Vite |
| Admin | Filament 5 |
| Motion | Motion (Framer), GSAP ScrollTrigger, Lenis (`prefers-reduced-motion` is respected) |
| Extras | Installable PWA (manifest, service worker, offline page) |

The home page (`/`) is a Blade view with React "islands" for SEO, and its script is `resources/js/landing.tsx`. Every other page is an Inertia page.

## Getting Started

### Requirements

- PHP 8.2+ with the `intl`, `mbstring`, `zip`, `pdo_mysql` and `fileinfo` extensions
- Composer
- Node 20+
- MySQL

### 1. Install

```bash
git clone <this-repo> bizz-the-guide
cd bizz-the-guide

composer install
npm install

cp .env.example .env
php artisan key:generate
```

### 2. Configure

Set these values in `.env`:

```env
APP_NAME="Bizz The Guide"
APP_URL=http://127.0.0.1:8000
DB_CONNECTION=mysql
DB_DATABASE=bizz_the_guide
DB_USERNAME=root
DB_PASSWORD=
SESSION_DRIVER=database
QUEUE_CONNECTION=sync
# Writes verification and reset emails to storage/logs
MAIL_MAILER=log
```

### 3. Run

Create an empty `bizz_the_guide` database, then run:

```bash
php artisan migrate --seed
npm run build          # or `npm run dev` while you work
php artisan serve
```

Open http://127.0.0.1:8000.

The seeder creates one admin account (see `database/seeders/DatabaseSeeder.php`) and some demo content. Every demo item is labelled **"Sample"**.

> [!WARNING]
> Change the seeded admin password before the site goes live.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the Vite dev server with hot reload |
| `npm run build` | Creates a production build in `public/build` |
| `npm run typecheck` | Runs the TypeScript check (`tsc --noEmit`) |
| `npm run world-map` | Rebuilds the dots for the home page map (`resources/js/data/world-map.json`) |
| `php artisan test` | Runs the PHPUnit feature tests |
| `php artisan grants:send-reminders` | Sends grant deadline reminders (the scheduler runs this daily at 08:00) |

## Project Layout

```
app/
  Http/Controllers/       Pages and actions (Auth/ holds login, join, reset, verify)
  Models/                 User, Company, Post, Grant, Event, Connection, Partner, Setting
  Services/               Business logic: CompanyService, NetworkService, GrantService
  Notifications/          Grant reminders and connection updates
  Filament/               Admin panel resources
resources/
  views/landing.blade.php Home page (Blade with SEO meta and JSON-LD)
  js/landing.tsx          Home page islands: hero, world map, partner logos
  js/Pages/               Inertia pages (Dashboard, Directory, News, Grants, Events, Networking, Auth)
  js/Layouts/             AppLayout (members), AuthLayout (login and join)
  js/components/          Shared UI: cards, Logo, Pill, world map, background paths
  css/app.css             Tailwind theme and brand tokens
scripts/world-map.mjs     Builds the map dot data
tests/Feature/            Feature tests
```

## Admin Panel

Go to `/admin`. Only users with the admin role can sign in.

From the panel you manage users, companies, posts, grants, events, partners and settings.

**To publish an article,** set `status` to `published` and set `published_at` to a date in the past.

## Built-in Rules

- **Joining:** new members only need to verify their email. Admins don't approve accounts.
- **Editing:** members can edit only their own company.
- **Rate limits:** login, join, password reset and the verification email allow 6 attempts per minute.
- **Logo uploads:** must be an image of 2 MB or less. They are stored in `public/uploads/logos`, so no storage link is needed.

## Brand

| Token | Value |
|---|---|
| Burgundy | `#5B1729` |
| Black | `#100E0F` |
| Gold | `#D4AF6A` |
| Ivory | `#F3E8D7` |
| Headings | Playfair Display |
| Body | Jost |

- Buttons are pill-shaped with a round arrow icon.
- Animations change only `transform`, `opacity` and `clip-path`, using the easing `cubic-bezier(0.22,1,0.36,1)`.
- Use the logo exactly as supplied. Don't redraw it.

## Deploying to cPanel (no SSH)

1. **Build on your computer.**
   - Set the production values in `.env`: `APP_ENV=production`, `APP_DEBUG=false`, the real `APP_URL` and your SMTP mail settings.
   - Keep the same `APP_KEY`.
   - Run `npm run build`.
2. **Create the database.** In cPanel, create a MySQL database and user. Then import a local export through phpMyAdmin.
3. **Upload the project** to a folder outside `public_html`, for example `/home/USER/bizz`.
   - Include `vendor/` and `public/build/`.
   - Leave out `node_modules/`.
4. **Point the domain at the app** in one of two ways:
   - Set the domain's document root to `bizz/public`.
   - Or copy the contents of `bizz/public` into `public_html`, then edit the paths in `public_html/index.php` to point to `../bizz/...`.
5. **Upload `.env`** with the production database details.
6. **Set PHP.** Under **Select PHP Version**, choose 8.2 or newer and turn on the extensions listed under [Requirements](#requirements).
7. **Add a cron job** that runs every minute:
   ```
   php /home/USER/bizz/artisan schedule:run
   ```
8. **Turn on HTTPS.** The PWA needs it.

## License

Private project. All rights reserved.
