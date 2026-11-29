# DFaucet: Decentralized Token Faucet

A full-stack blockchain application built on the Internet Computer platform that allows users to claim free tokens and transfer them to other users. This project demonstrates my understanding of Web3 development, smart contracts, blockchain authentication, and modern web technologies.

## 🎯 Project Overview

**DFaucet** is a decentralized token distribution and transfer application built with:
- **Backend**: Motoko smart contracts deployed on the Internet Computer (IC) blockchain
- **Frontend**: React with Material-UI for a responsive user interface
- **Authentication**: Internet Computer's secure identity provider
- **Token**: Custom DSHA token with 1 billion token supply

This project showcases my ability to build end-to-end blockchain applications, integrate decentralized authentication, and create user-friendly interfaces for Web3 applications.

## 📸 Screenshot

![DFaucet showing the faucet, balance checker, and transfer form](./screenshots/cropped-screenshot.png)

## ✨ Key Features

### 1. **Secure Token Management**
- Custom Motoko smart contract handling token balances and transfers
- Persistent state management using Motoko's HashMap and stable storage
- Principal-based account identification for secure transactions

### 2. **Faucet System**
- Users can claim 10,000 DSHA tokens once per account
- One-time payout mechanism to prevent abuse
- Real-time balance updates after claims

### 3. **Token Transfers**
- Transfer DSHA tokens between accounts
- Validation of sufficient balance before transactions
- Secure sender verification using caller identity

### 4. **Internet Computer Authentication**
- OAuth-like authentication using Internet Computer's identity provider
- Automatic login flow for first-time users
- Session management and secure principal handling

### 5. **Responsive UI Components**
- **Header**: Navigation and branding
- **Balance Display**: Real-time token balance for logged-in user
- **Faucet Component**: Claim free tokens with one-click
- **Transfer Component**: Send tokens to other users securely

## 🛠️ Tech Stack

- **Blockchain**: Internet Computer (IC)
- **Smart Contracts**: Motoko
- **Frontend Framework**: React 16.8.2
- **UI Library**: Material-UI v4
- **Build Tool**: Webpack 5
- **Language**: TypeScript
- **Authentication**: @dfinity/auth-client
- **IC Agent**: @dfinity/agent, @dfinity/candid, @dfinity/principal

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- DFX command-line tools (IC SDK)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd token
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the local IC network** (in a separate terminal)
```bash
dfx start --background
```

4. **Deploy to local network**
```bash
dfx deploy
```

5. **Start development server**
```bash
npm start
```

The application will open at `http://localhost:8080`

## 💻 How to Use

### Claim Tokens
1. Log in with your Internet Computer identity
2. Click the "Claim Payout" button to receive 10,000 DSHA tokens
3. Each account can only claim once

### Check Balance
- Your current token balance displays at the top of the application
- Balance updates automatically after transactions

### Transfer Tokens
1. Enter the recipient's principal ID
2. Specify the amount to transfer
3. Click "Transfer" to send tokens
4. Transactions are verified on-chain for security

## 📋 Project Structure

```
token/
├── src/
│   ├── token/
│   │   └── main.mo              # Motoko smart contract
│   └── token_assets/
│       ├── src/
│       │   ├── index.html       # Main HTML file
│       │   ├── index.jsx        # React entry point
│       │   └── components/
│       │       ├── App.jsx      # Main React component
│       │       ├── Header.jsx   # Header component
│       │       ├── Balance.jsx  # Balance display
│       │       ├── Faucet.jsx   # Claim tokens
│       │       └── Transfer.jsx # Transfer tokens
│       └── assets/
│           ├── main.css        # Styling
│           └── favicon.ico     # Site icon
├── dfx.json                     # IC project configuration
├── package.json                 # Dependencies
├── webpack.config.js            # Build configuration
└── tsconfig.json               # TypeScript configuration
```

## 🔧 Smart Contract Details

### Token Actor
- **Owner**: Run `dfx identity get-principal` to get your principal
- **Total Supply**: 1,000,000,000 DSHA
- **Symbol**: DSHA

### Key Functions
- `balanceOf(who: Principal)` - Query account balance
- `getSymbol()` - Retrieve token symbol
- `payOut()` - Claim faucet tokens (10,000 DSHA per account)
- `transfer(to: Principal, amount: Nat)` - Transfer tokens between accounts

## 🌐 Deployment to Internet Computer

To deploy this application to the live Internet Computer network:

1. **Create and deploy canisters**
```bash
dfx deploy --network ic
```

2. **Get your canister IDs**
```bash
dfx canister --network ic id token
dfx canister --network ic id token_assets
```

3. **Access your live application**
- Combine your token_assets canister ID with: `<canister-id>.raw.ic0.app`
- Example: `zdv65-7qaaa-aaaai-qibdq-cai.raw.ic0.app`

## 📊 What I Learned

Through building this project, I gained hands-on experience with:
- ✅ Writing and deploying smart contracts on the Internet Computer
- ✅ Understanding decentralized authentication and principal-based identities
- ✅ Building full-stack Web3 applications
- ✅ State management in blockchain applications
- ✅ React component architecture and Material-UI
- ✅ Integration between frontend and blockchain backend
- ✅ Webpack configuration for blockchain projects
- ✅ TypeScript in production environments

## 🔐 Security Considerations

- **One-time Claims**: Faucet payout limited to one per principal to prevent abuse
- **Balance Validation**: All transfers verify sufficient funds before execution
- **Caller Verification**: Motoko's `msg.caller` ensures secure transaction authentication
- **Stable Storage**: Account balances persist through canister upgrades
- **Principal-based Access**: Each user is uniquely identified by their IC principal

### What to Keep Private
Never commit these files to GitHub:
```
node_modules/
.dfx/
dist/
.env
.env.local
.DS_Store
*.wasm
~/.config/dfx/identity/*/identity.pem  # Your private keys!
```

**Important**: Principal IDs are public identifiers (like wallet addresses) and are safe to share. However, **never share your private keys or seed phrases** — these control your actual account!

## 📝 Commands Reference

### Local Development
```bash
npm start              # Start webpack dev server
npm run build          # Build for production
npm run prebuild       # Copy IC declarations
```

### Internet Computer CLI
```bash
dfx start              # Start local IC network
dfx deploy             # Deploy to local network
dfx canister call token balanceOf "($PRINCIPAL)"  # Check balance
dfx canister call token transfer "($TO, $AMOUNT)" # Transfer tokens
```

## 🎓 Next Steps & Improvements

- Implement token burning mechanism
- Add transaction history/ledger
- Create governance system for token holders
- Implement tiered claims (increasing amounts over time)
- Add recipient lookup by username instead of principal ID
- Create admin dashboard for canister management

## 📞 Contact & Questions

Feel free to reach out if you have questions about this project or my experience building blockchain applications!

---

**Built with** ❤️ **on the Internet Computer**
