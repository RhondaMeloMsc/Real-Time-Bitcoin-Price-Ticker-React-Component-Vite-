
import { useEffect, useRef, useState } from 'react'

/**
 * BtcPriceTicker
 * - Auto-refreshes BTC price on an interval (default 3s)
 * - Tries CoinDesk first, then falls back to CoinGecko
 * - Cleans up timers on unmount to prevent memory leaks
 */
export default function BtcPriceTicker({ intervalMs = 3000, currency = 'USD' }) {
  const [price, setPrice] = useState(null)
  const [source, setSource] = useState('—')
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => {
    let disposed = false

    async function fetchPrice() {
      try {
        // Try CoinDesk
        const res = await fetch('https://api.coindesk.com/v1/bpi/currentprice/BTC.json', { cache: 'no-store' })
        if (res.ok) {
          const data = await res.json()
          const usd = data?.bpi?.USD?.rate_float
          if (typeof usd === 'number') {
            !disposed && setPrice(usd)
            !disposed && setSource('CoinDesk')
            !disposed && setError(null)
            !disposed && setLastUpdated(new Date())
            return
          }
        }
        // Fallback to CoinGecko
        const cg = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd', { cache: 'no-store' })
        if (cg.ok) {
          const d = await cg.json()
          const usd = d?.bitcoin?.usd
          if (typeof usd === 'number') {
            !disposed && setPrice(usd)
            !disposed && setSource('CoinGecko')
            !disposed && setError(null)
            !disposed && setLastUpdated(new Date())
            return
          }
        }
        throw new Error('Unable to fetch price from both APIs')
      } catch (e) {
        !disposed && setError(e.message || 'Fetch error')
      }
    }

    // initial fetch
    fetchPrice()
    // schedule
    timerRef.current = setInterval(fetchPrice, intervalMs)

    return () => {
      disposed = true
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [intervalMs])

  const nf = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
  const display = (price != null) ? nf.format(price) : '—'
  const updated = lastUpdated ? lastUpdated.toLocaleTimeString() : '—'

  return (
    <div style={styles.wrapper} role="group" aria-label="BTC price ticker">
      <div style={styles.line}>
        <span style={styles.label}>BTC Price:</span>
        <span style={styles.price}>{display}</span>
      </div>
      <div style={styles.meta}>
        <span>Source: {source}</span>
        <span>Updated: {updated}</span>
      </div>
      {error && <div style={styles.error}>Error: {error}</div>}
    </div>
  )
}

const styles = {
  wrapper: { display: 'inline-block', minWidth: 320, padding: 16, borderRadius: 12, border: '1px solid #e5e7eb', background: '#fff' },
  line: { display: 'flex', alignItems: 'baseline', gap: 8 },
  label: { color: '#6b7280', fontSize: 14 },
  price: { fontWeight: 700, fontSize: 24 },
  meta: { display: 'flex', gap: 16, marginTop: 8, color: '#6b7280', fontSize: 12 },
  error: { marginTop: 8, color: '#b91c1c', fontSize: 12 }
}
