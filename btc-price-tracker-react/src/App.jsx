
import BtcPriceTicker from './components/BtcPriceTicker.jsx'

export default function App() {
  return (
    <div style={styles.page}>
      <h1 style={styles.h1}>Real-time Bitcoin Price Tracker</h1>
      <p style={styles.p}>A reusable React component that auto-refreshes every 3 seconds.</p>
      <div style={styles.card}>
        <BtcPriceTicker intervalMs={3000} currency="USD" />
      </div>
      <p style={{...styles.p, marginTop: 24}}>
        Try embedding <code>&lt;BtcPriceTicker /&gt;</code> in your own app. See README for instructions.
      </p>
    </div>
  )
}

const styles = {
  page: { fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif', padding: 24, maxWidth: 720, margin: '0 auto' },
  h1: { fontSize: 28, marginBottom: 8 },
  p: { color: '#444' },
  card: { border: '1px solid #e5e7eb', borderRadius: 12, padding: 16, marginTop: 16, boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }
}
