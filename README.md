🪙 Real-Time Bitcoin Price Tracker (React + Vite)

A standalone React.js component that automatically updates the Bitcoin (BTC) price every 3 seconds using public APIs.
Built for speed, reusability, and clarity — works as a demo app or a drop-in subcomponent for any React project.

🚀 Features

Live BTC price updates every 3 seconds (no user input needed)

Primary data source: CoinDesk API, with CoinGecko fallback

Clean API call scheduling with auto-cleanup on unmount

Simple styling and currency formatting (USD by default)

Works as a standalone Vite app or reusable component

🧩 Tech Stack

React 18 · Vite 5 · JavaScript (ESM) · CoinDesk API · CoinGecko API

⚙️ Quick Start
# 1. Unzip or clone
cd btc-price-tracker-react

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev


Then open the URL printed in your terminal (usually http://localhost:5173
).

🧠 Usage as a Component

To embed the tracker inside another React app:

import BtcPriceTicker from "./src/components/BtcPriceTicker.jsx";

function Dashboard() {
  return <BtcPriceTicker intervalMs={3000} currency="USD" />;
}

Props
Prop	Type	Default	Description
intervalMs	number	3000	Refresh interval in milliseconds
currency	string	"USD"	Display currency label
🧪 Example Output
BTC Price: $64,231.47
Source: CoinDesk
Updated: 10:21:06 AM

⚠️ Notes

This demo uses public endpoints; for production, add caching and rate-limit handling.

CoinDesk may occasionally rate-limit or change endpoints; component automatically falls back to CoinGecko.

Cleanly stops API calls when unmounted to avoid memory leaks.

🧾 License

MIT © 2025 Rhonda Melo

📎 Tags

#Bitcoin #React #FrontendDevelopment #DeFi #WebDevelopment #Vite #JavaScript
