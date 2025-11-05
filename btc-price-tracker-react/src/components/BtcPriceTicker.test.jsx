
import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import BtcPriceTicker from './BtcPriceTicker.jsx'

describe('BtcPriceTicker', () => {
  it('renders without crashing', () => {
    const { getByText } = render(<BtcPriceTicker />)
    expect(getByText(/BTC Price/i)).toBeTruthy()
  })
})
