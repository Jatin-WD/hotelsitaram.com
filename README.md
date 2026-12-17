# Hotel Sita Ram

Premium hotel booking and property-management foundation built with Next.js App Router, TypeScript, Prisma and MySQL.

## Local setup

1. Install Node.js 24 LTS.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` plus a strong `SESSION_SECRET`.
3. Install packages:

```bash
npm install
```

4. Generate Prisma Client and apply the schema:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

5. Start the application:

```bash
npm run dev
```

Open `http://localhost:3000/setup` to create the property configuration and first Super Admin. Never commit `.env` or production credentials.

## Production

```bash
npm ci
npx prisma generate
npx prisma migrate deploy
npm run build
npm run start
```

For Hostinger Node.js hosting, use the project start command `npm run start`, set the application root to the deployed project, and configure the environment variables in hPanel. MySQL must be provisioned before running migrations. Uploaded media should use persistent hosting storage or an external object store; do not place production uploads in `.next`.

## Payment configuration

Razorpay order creation and signature verification remain disabled until `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` are configured. SMTP values are required before enabling guest email notifications.

## Verification

```bash
npm run build
npx playwright install chromium
npx playwright test
```

The smoke suite covers the public homepage, rooms route/navigation and unauthenticated admin redirect. A working MySQL database is required to exercise setup, inventory, availability, reservations, payments and reports.

## Current implementation

See [BUILD_STATUS.md](BUILD_STATUS.md) for completed modules, pending work, technical decisions and known deployment limitations.
