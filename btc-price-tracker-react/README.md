
# Real-time Bitcoin Price Tracker (React + Vite)

A standalone, reusable React component that auto-updates the Bitcoin (BTC) price every 3 seconds
(with graceful fallback). Drop it into any React app, or run this project standalone.

- Updates on an interval (default 3000 ms)
- No user interaction required
- Primary API: CoinDesk public endpoint
- Fallback API: CoinGecko (no API key)
- Clean unmount/cleanup to avoid memory leaks
- Lightweight (Vite + React 18)

## Quick start

```bash
npm install
npm run dev
```

Open the URL printed in your terminal (typically http://localhost:5173).

## Use the component in your own app

```jsx
import BtcPriceTicker from "./src/components/BtcPriceTicker.jsx";

function MyPage() {
  return <BtcPriceTicker intervalMs={3000} currency="USD" />;
}
```

## Props

- `intervalMs` (number, default `3000`) — polling interval in ms
- `currency` (string, default `USD`) — display currency; USD is recommended

## Safety / Notes
- This demo hits public APIs. For production, add rate limiting, caching, and error telemetry.
- CoinDesk public API may change; component falls back to CoinGecko when necessary.

## License
MIT © 2025
