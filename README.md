# Alpaca Cria - A React Native Starter for Alpaca Markets

A feature-rich React Native starter kit for building trading apps with [Alpaca Markets](https://alpaca.markets/). Built with Expo SDK 54, this project aims to be a good foundation/inspiration for Fintechs building trading apps. It provides real-time market data, order management, and portfolio tracking out of the box.

The current set-up uses API keys set on the .env files. For a production ready the Oauth2 authentication will need to be used instead.

## Demo (Paper Trading)

[![Alpaca-Cria demo video](https://markdown-videos-api.jorgenkh.no/url?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DC5JED4L91JQ)](https://www.youtube.com/watch?v=C5JED4L91JQ)

## Demo (UI Kit)

[UI Kit - Watch](https://youtube.com/shorts/Jmjirt79qsY)

## Why This Starter?

Building a trading app from scratch is complex. This starter handles some hard parts:

- **Alpaca API Integration** - Pre-configured hooks for market data, trading, and account management
- **Real-time Updates** - TanStack Query with smart caching and background refetching
- **Native Performance** - Optimized with FlashList, Reanimated, and Skia charts
- **Accessible UI** - Built on @rn-primitives for screen reader support

## Architecture

```
├── app/                    # Expo Router file-based navigation
│   ├── (tabs)/            # Tab navigation (Portfolio, Market, Account)
│   └── (modal)/           # Modal screens (Stock details, Orders, Positions)
├── components/
│   ├── trading/           # Trading-specific components
│   └── ui/                # Reusable UI primitives
├── lib/
│   ├── api/               # Alpaca API client and endpoints
│   ├── hooks/             # TanStack Query hooks for data fetching
│   ├── store/             # Jotai atoms for client state
│   ├── types/             # TypeScript types for Alpaca API
│   └── utils/             # Formatters, validators, calculations
```

## Tech Stack

| Category      | Technology                   |
| ------------- | ---------------------------- |
| Framework     | Expo SDK 54 + Expo Router 6  |
| UI            | React 19 + React Native 0.81 |
| Styling       | NativeWind (Tailwind CSS)    |
| Server State  | TanStack Query               |
| Client State  | Jotai                        |
| Lists         | @shopify/flash-list          |
| Charts        | @shopify/react-native-skia   |
| Animations    | react-native-reanimated      |
| Accessibility | @rn-primitives               |

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- [Alpaca Markets Account](https://app.alpaca.markets/) (free paper trading account)
- iOS Simulator or Android Emulator (or physical device)

### Setup

1. Clone and install dependencies:

```bash
git clone <repo-url>
cd alpaca-cria
bun install
```

2. Configure environment variables:

```bash
cp .env.example .env
```

Edit `.env` with your Alpaca API credentials from [https://app.alpaca.markets/](https://app.alpaca.markets/)

3. Generate native projects:

```bash
bun run prebuild
```

4. Run the app:

```bash
# iOS
bun run ios

# Android
bun run android
```

## Available Scripts

| Command             | Description                                |
| ------------------- | ------------------------------------------ |
| `bun run ios`       | Run on iOS simulator                       |
| `bun run android`   | Run on Android emulator                    |
| `bun run start`     | Start Expo dev server                      |
| `bun run lint`      | Check for linting errors                   |
| `bun run lint:fix`  | Auto-fix linting errors                    |
| `bun run format`    | Format code with Prettier                  |
| `bun run typecheck` | Run TypeScript checks                      |
| `bun run test`      | Run tests                                  |
| `bun run validate`  | Run all checks (lint + format + typecheck) |

## UI Kit Preview

The app includes a built-in UI kit preview showcasing all available components. This is useful for:

- Exploring available components before building new features
- Testing component variants and states
- Ensuring consistent styling across the app

Access it via the Account tab → UI Kit Preview.

## Key Features

### Market Data

- Real-time stock quotes and bars
- Historical price charts with multiple time periods
- Stock search with fuzzy matching
- Company fundamentals and news
- Company logos via [Elbstream Logo API](https://elbstream.com/logos)

### Trading

- Market and limit orders
- Order confirmation flow
- Order history and management
- Position tracking with P&L

### Portfolio

- Account balance and buying power
- Portfolio performance charts
- Position list with real-time updates

## Data Fetching Patterns

All API calls use TanStack Query hooks from `lib/hooks/`:

```typescript
import { useLatestQuote, useStockBars } from '@/lib/hooks';

function StockPrice({ symbol }: { symbol: string }) {
  const { data: quote, isLoading } = useLatestQuote(symbol);
  // ...
}
```

## State Management

- **Server state**: TanStack Query (automatic caching, background updates)
- **Client state**: Jotai atoms in `lib/store/`
- **Form state**: Local `useState`

## Attributions

- Company logos provided by [Elbstream](https://elbstream.com/logos)

## Contributing

This project is licensed under GPL-3.0. Any modifications or derivative works must also be open source under the same license.

## License

GNU General Public License v3.0 - see [LICENSE](LICENSE) for details.

---

Built with ❤️ for the trading community
