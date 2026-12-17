# Hotel Sita Ram — PHP/MySQL edition

This directory is the Native PHP 8.2 + MySQL deployment target for Hostinger.

## Local/Hostinger setup

1. Create a MySQL database and import `database.sql`.
2. Copy `config.example.php` to `config.php` and fill in the database credentials.
3. Point the domain document root to `php/public` (or copy its contents to `public_html`).
4. Keep `config.php` outside the public directory when possible.

The existing Next.js application remains at the repository root during the migration.
