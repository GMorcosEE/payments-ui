# Payments UI

Next.js interface for payment processing and reconciliation.

## Features

- Create payments with idempotency
- View payment list with real-time status updates
- Payment detail view with reconciliation results
- Account balance view with ledger state

## Pages

- `/` - Payment creation and list
- `/payments/[id]` - Payment details
- `/accounts/[accountId]` - Account balance

## Development

This UI is automatically started when opening `payments-api` in Ona.
The UI communicates with the API at `http://localhost:3001`.
