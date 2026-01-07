# Payments UI

Next.js interface for the enterprise payment processing system. This repository is automatically cloned when opening the [payments-api](https://github.com/YOUR_USERNAME/payments-api) repository in Ona/Gitpod.

## Overview

Modern, responsive UI for creating payments, viewing reconciliation results, and monitoring account balances. Built with Next.js 14 using the App Router and TypeScript.

## Features

✅ **Payment Creation** - Form with validation and idempotency  
✅ **Real-Time Updates** - Payment list polls every 3 seconds  
✅ **Payment Details** - View reconciliation status and results  
✅ **Account Balances** - Display running balance from ledger  
✅ **Responsive Design** - Works on desktop and mobile  

## Pages

- **`/`** - Payment creation form and list view
- **`/payments/[id]`** - Individual payment details with reconciliation
- **`/accounts/[accountId]`** - Account balance and ledger state

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Inline styles (no external CSS framework)
- **API Communication**: Fetch API with polling

## Development

### Standalone Development

```bash
npm install
npm run dev
```

The UI will be available at `http://localhost:3000`.

### Multi-Repo Development

This repository is designed to work as part of a multi-repo setup:

1. Open [payments-api](https://github.com/YOUR_USERNAME/payments-api) in Ona/Gitpod
2. This repo is automatically cloned to `/workspaces/payments-ui`
3. Dependencies are installed via automations
4. UI starts automatically with the full system

## API Configuration

The UI expects the API to be available at:
- **Development**: `http://localhost:3001`
- **Configured via**: `NEXT_PUBLIC_API_URL` environment variable

## Project Structure

```
app/
├── layout.tsx              # Root layout with header
├── page.tsx                # Payment creation and list
├── payments/
│   └── [id]/
│       └── page.tsx        # Payment detail view
└── accounts/
    └── [accountId]/
        └── page.tsx        # Account balance view
```

## Key Components

### Payment List
- Displays all payments with status badges
- Auto-refreshes every 3 seconds
- Color-coded status indicators (pending, completed, failed)

### Payment Form
- Account ID input
- Amount input with validation
- Optional description
- Automatic idempotency key generation

### Payment Details
- Full payment information
- Reconciliation status and results
- Discrepancy tracking
- Timestamps for all events

### Account Balance
- Current balance display
- Account ID
- Currency information

## Related Repositories

- **[payments-api](https://github.com/YOUR_USERNAME/payments-api)** - Main orchestrator repository
- **[recon-worker](https://github.com/YOUR_USERNAME/recon-worker)** - Background reconciliation worker

## Getting Started

**Don't clone this repo directly!** Instead:

1. Open [payments-api](https://github.com/YOUR_USERNAME/payments-api) in Ona/Gitpod
2. The devcontainer will automatically clone this repo
3. All services will start together
4. Access the UI at the provided preview URL

## Scripts

- `npm run dev` - Start development server on port 3000
- `npm run build` - Build for production
- `npm run start` - Start production server

## Environment Variables

- `NEXT_PUBLIC_API_URL` - API endpoint (default: `http://localhost:3001`)

## License

MIT
