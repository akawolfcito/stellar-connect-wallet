# Stellar Connect Wallet

Simple Payment dApp built on Stellar Testnet with Freighter wallet integration.

Built for [Rise In - Stellar Journey to Mastery](https://www.risein.com/) - Level 1 White Belt.

## Features

- Connect and disconnect Freighter wallet
- View XLM balance on Testnet
- Send XLM payments to any Testnet address
- Transaction confirmation with hash and Stellar Expert link

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- @stellar/stellar-sdk v15
- @stellar/freighter-api v6

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/)
- [Freighter Wallet](https://www.freighter.app/) browser extension
- Freighter configured to **Testnet**

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/akawolfcito/stellar-connect-wallet.git
   cd stellar-connect-wallet
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open `http://localhost:5173` in your browser.

## Funding Your Testnet Account

Use the [Stellar Friendbot](https://friendbot.stellar.org/?addr=YOUR_PUBLIC_KEY) to fund your testnet account with 10,000 XLM.

## Taking Screenshots

Automated screenshot capture is available via Playwright:

1. Start the dev server:

   ```bash
   pnpm dev
   ```

2. In a separate terminal, run the screenshot script:

   ```bash
   pnpm screenshots
   ```

3. A browser window will open. When prompted, manually connect your Freighter wallet and approve transactions. Screenshots are saved to the `screenshots/` directory.

## Screenshots

### Wallet Disconnected

![Wallet Disconnected](screenshots/wallet-disconnected.png)

### Freighter Connection Request

![Freighter Connection Request](screenshots/freighter-connection-request.png)

### Wallet Connected with Balance

![Wallet Connected](screenshots/wallet-connected.png)

### Send Payment Form

![Send Payment](screenshots/send-payment.png)

### Freighter Transaction Confirmation

![Freighter Confirm Transaction](screenshots/freighter-confirm-transaction.png)

### Transaction Successful

![Transaction Success](screenshots/transaction-success.png)

### Stellar Expert Verification

![Stellar Expert](screenshots/stellar-expert-verification.png)

## License

MIT
