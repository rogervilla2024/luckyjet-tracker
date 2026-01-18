import { useState, useEffect, useMemo } from 'react'
import { Rocket, TrendingUp, TrendingDown, Zap, Clock, RefreshCw } from 'lucide-react'
import { formatMultiplier, getMultiplierClass, formatRelativeTime, formatTime } from '../utils/formatters'

/**
 * LiveFeed component - Displays real-time Lucky Jet multiplier history
 */
export default function LiveFeed({ history = [], isConnected = false, onRefresh }) {
  const [displayCount, setDisplayCount] = useState(50)
  const [filter, setFilter] = useState('all') // all, high, mega

  // Filter history based on selected filter
  const filteredHistory = useMemo(() => {
    switch (filter) {
      case 'high':
        return history.filter(round => round.multiplier >= 10)
      case 'mega':
        return history.filter(round => round.multiplier >= 100)
      default:
        return history
    }
  }, [history, filter])

  const displayedHistory = filteredHistory.slice(0, displayCount)

  // Stats for current view
  const viewStats = useMemo(() => {
    if (history.length === 0) return null
    const last50 = history.slice(0, 50)
    const avg = last50.reduce((sum, r) => sum + r.multiplier, 0) / last50.length
    const max = Math.max(...last50.map(r => r.multiplier))
    const above2x = last50.filter(r => r.multiplier >= 2).length
    const above10x = last50.filter(r => r.multiplier >= 10).length

    return { avg, max, above2x, above10x, total: last50.length }
  }, [history])

  return (
    <div className="card">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-900/50 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-dark-100">Live Multiplier Feed</h2>
            <div className="flex items-center gap-2 text-sm">
              <span className={isConnected ? 'text-primary-400' : 'text-red-400'}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
              {history.length > 0 && (
                <>
                  <span className="text-dark-600">|</span>
                  <span className="text-dark-500">{history.length} rounds tracked</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Filter buttons */}
          <div className="flex bg-dark-800 rounded-lg p-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                filter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'text-dark-400 hover:text-dark-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('high')}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                filter === 'high'
                  ? 'bg-primary-600 text-white'
                  : 'text-dark-400 hover:text-dark-200'
              }`}
            >
              10x+
            </button>
            <button
              onClick={() => setFilter('mega')}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                filter === 'mega'
                  ? 'bg-accent-600 text-white'
                  : 'text-dark-400 hover:text-dark-200'
              }`}
            >
              100x+
            </button>
          </div>

          {onRefresh && (
            <button
              onClick={onRefresh}
              className="p-2 text-dark-400 hover:text-primary-400 hover:bg-dark-800 rounded-lg transition-colors"
              title="Refresh"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      {viewStats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-dark-800/50 rounded-xl p-3">
            <div className="text-dark-500 text-xs mb-1">Avg (Last 50)</div>
            <div className="text-lg font-bold text-primary-400 font-mono">
              {formatMultiplier(viewStats.avg)}
            </div>
          </div>
          <div className="bg-dark-800/50 rounded-xl p-3">
            <div className="text-dark-500 text-xs mb-1">Max (Last 50)</div>
            <div className="text-lg font-bold text-accent-400 font-mono">
              {formatMultiplier(viewStats.max)}
            </div>
          </div>
          <div className="bg-dark-800/50 rounded-xl p-3">
            <div className="text-dark-500 text-xs mb-1">Above 2x</div>
            <div className="text-lg font-bold text-primary-300 font-mono">
              {viewStats.above2x}/{viewStats.total}
            </div>
          </div>
          <div className="bg-dark-800/50 rounded-xl p-3">
            <div className="text-dark-500 text-xs mb-1">Above 10x</div>
            <div className="text-lg font-bold text-accent-300 font-mono">
              {viewStats.above10x}/{viewStats.total}
            </div>
          </div>
        </div>
      )}

      {/* Multiplier Grid */}
      {displayedHistory.length > 0 ? (
        <>
          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
            {displayedHistory.map((round, index) => (
              <MultiplierCell
                key={round.id || index}
                round={round}
                isLatest={index === 0}
              />
            ))}
          </div>

          {/* Load More */}
          {filteredHistory.length > displayCount && (
            <div className="mt-4 text-center">
              <button
                onClick={() => setDisplayCount(prev => prev + 50)}
                className="btn-secondary text-sm"
              >
                Load More ({filteredHistory.length - displayCount} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <Rocket className="w-12 h-12 text-dark-600 mx-auto mb-4 animate-bounce" />
          <p className="text-dark-500">
            {filter !== 'all'
              ? `No multipliers matching the ${filter} filter`
              : 'Waiting for multiplier data...'}
          </p>
          <p className="text-dark-600 text-sm mt-2">
            Connect to the live feed to see real-time results
          </p>
        </div>
      )}

      {/* Recent High Multipliers */}
      {history.length > 0 && (
        <HighMultipliersList history={history} />
      )}
    </div>
  )
}

/**
 * Individual multiplier cell component
 */
function MultiplierCell({ round, isLatest }) {
  const multiplierClass = getMultiplierClass(round.multiplier)

  return (
    <div
      className={`${multiplierClass} ${
        isLatest ? 'ring-2 ring-primary-400 ring-offset-2 ring-offset-dark-900' : ''
      } text-center py-2 px-1 transition-all duration-300 hover:scale-105`}
      title={`${formatMultiplier(round.multiplier)} at ${formatTime(round.timestamp)}`}
    >
      <span className="text-sm font-bold">
        {formatMultiplier(round.multiplier, round.multiplier >= 100 ? 0 : round.multiplier >= 10 ? 1 : 2)}
      </span>
    </div>
  )
}

/**
 * List of recent high multipliers
 */
function HighMultipliersList({ history }) {
  const highMultipliers = useMemo(() => {
    return history
      .filter(round => round.multiplier >= 50)
      .slice(0, 5)
  }, [history])

  if (highMultipliers.length === 0) return null

  return (
    <div className="mt-6 pt-6 border-t border-dark-700">
      <h3 className="text-sm font-semibold text-dark-300 mb-3 flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-accent-400" />
        Recent High Multipliers (50x+)
      </h3>
      <div className="space-y-2">
        {highMultipliers.map((round, index) => (
          <div
            key={round.id || index}
            className="flex items-center justify-between bg-dark-800/50 rounded-lg px-4 py-2"
          >
            <div className="flex items-center gap-3">
              <Rocket className="w-4 h-4 text-accent-400" />
              <span className={`font-bold font-mono ${
                round.multiplier >= 100 ? 'text-accent-400' : 'text-primary-400'
              }`}>
                {formatMultiplier(round.multiplier)}
              </span>
            </div>
            <div className="flex items-center gap-2 text-dark-500 text-sm">
              <Clock className="w-3 h-3" />
              <span>{formatRelativeTime(round.timestamp)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
