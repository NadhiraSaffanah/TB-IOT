import { useContext } from 'react'
import StationsContext from './StationsContext.js'

export function useStations() {
  const context = useContext(StationsContext)
  if (!context) throw new Error('useStations must be used within StationsProvider')
  return context
}
