import { useState, useEffect, useCallback } from 'react'

const API_BASE = import.meta.env.PROD ? '' : 'http://localhost:8005'

/**
 * Custom hook for fetching Lucky Jet statistics from the API
 * @param {Object} options - Configuration options
 * @returns {Object} Stats data, loading state, and methods
 */
export function useStats(options = {}) {
  const { autoRefresh = true, refreshInterval = 30000 } = options

  const [stats, setStats] = useState(null)
  const [history, setHistory] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  /**
   * Fetch current statistics
   */
  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/api/stats`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setStats(data)
      setLastUpdated(new Date())
      setError(null)
    } catch (err) {
      console.error('[useStats] Failed to fetch stats:', err)
      setError(err.message)
    }
  }, [])

  /**
   * Fetch multiplier history
   * @param {number} limit - Number of records to fetch
   * @param {number} offset - Offset for pagination
   */
  const fetchHistory = useCallback(async (limit = 100, offset = 0) => {
    try {
      const response = await fetch(`${API_BASE}/api/history?limit=${limit}&offset=${offset}`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setHistory(data)
      return data
    } catch (err) {
      console.error('[useStats] Failed to fetch history:', err)
      setError(err.message)
      return []
    }
  }, [])

  /**
   * Fetch statistics for a specific time range
   * @param {string} range - Time range (1h, 24h, 7d, 30d)
   */
  const fetchRangeStats = useCallback(async (range = '24h') => {
    try {
      const response = await fetch(`${API_BASE}/api/stats/${range}`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (err) {
      console.error('[useStats] Failed to fetch range stats:', err)
      setError(err.message)
      return null
    }
  }, [])

  /**
   * Add a new multiplier to the history (from WebSocket)
   * @param {Object} round - New round data
   */
  const addRound = useCallback((round) => {
    setHistory(prev => [round, ...prev].slice(0, 200))

    // Update stats incrementally
    setStats(prev => {
      if (!prev) return prev
      const newCount = prev.totalRounds + 1
      const newAverage = ((prev.averageMultiplier * prev.totalRounds) + round.multiplier) / newCount

      return {
        ...prev,
        totalRounds: newCount,
        averageMultiplier: newAverage,
        lastMultiplier: round.multiplier,
        lastUpdated: new Date().toISOString()
      }
    })

    setLastUpdated(new Date())
  }, [])

  /**
   * Refresh all data
   */
  const refresh = useCallback(async () => {
    setIsLoading(true)
    await Promise.all([fetchStats(), fetchHistory()])
    setIsLoading(false)
  }, [fetchStats, fetchHistory])

  // Initial fetch
  useEffect(() => {
    refresh()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-refresh
  useEffect(() => {
    if (!autoRefresh) return

    const intervalId = setInterval(() => {
      fetchStats()
    }, refreshInterval)

    return () => clearInterval(intervalId)
  }, [autoRefresh, refreshInterval, fetchStats])

  return {
    stats,
    history,
    isLoading,
    error,
    lastUpdated,
    fetchStats,
    fetchHistory,
    fetchRangeStats,
    addRound,
    refresh
  }
}

export default useStats
