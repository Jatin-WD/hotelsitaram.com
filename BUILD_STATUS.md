# PHP + MySQL Build Status

## Implemented

- PHP 8.2 deployment structure for Hostinger
- PDO MySQL bootstrap with prepared statements
- CSRF token and output escaping helpers
- Public PHP router and responsive hospitality shell
- MySQL schema for users, rooms, bookings, payments, invoices, holds, pages and housekeeping
- Authentication helper layer
- Public hotel assets moved under `php/public/hotel`

## In progress

- Setup wizard and first-admin creation
- Staff login and role permissions
- Availability and booking transactions
- Admin PMS modules
- Razorpay, invoices, CMS and reports

## Deployment requirement

Do not deploy until `php/config.php` is created with production MySQL credentials and the remaining modules are tested.
