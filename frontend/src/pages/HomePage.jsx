import { useState, useEffect, useMemo } from 'react'
import {
  Rocket,
  TrendingUp,
  BarChart3,
  Activity,
  Zap,
  Target,
  AlertCircle,
  Info,
  ChevronRight,
  Flame,
  Shield,
  Clock,
  Users,
  Globe
} from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts'
import LiveFeed from '../components/LiveFeed'
import { useWebSocket } from '../hooks/useWebSocket'
import { useStats } from '../hooks/useStats'
import {
  formatMultiplier,
  formatNumber,
  formatPercentage,
  formatRTP,
  formatHouseEdge,
  getMultiplierColor,
  calculateStats
} from '../utils/formatters'

// Lucky Jet specific constants
const LUCKY_JET_RTP = 97
const LUCKY_JET_MAX_MULTIPLIER = 10000
const LUCKY_JET_PROVIDER = '1Games'

export default function HomePage() {
  const { isConnected, lastMessage, connectionError } = useWebSocket()
  const { stats, history, isLoading, addRound, refresh } = useStats()

  // Handle incoming WebSocket messages
  useEffect(() => {
    if (lastMessage?.type === 'round_result') {
      addRound(lastMessage.data)
    }
  }, [lastMessage, addRound])

  // Calculate derived statistics
  const derivedStats = useMemo(() => {
    if (!history || history.length === 0) return null
    const multipliers = history.map(r => r.multiplier)
    return calculateStats(multipliers)
  }, [history])

  // Prepare chart data
  const chartData = useMemo(() => {
    if (!history || history.length === 0) return []
    return history.slice(0, 50).reverse().map((round, index) => ({
      index: index + 1,
      multiplier: round.multiplier,
      color: getMultiplierColor(round.multiplier)
    }))
  }, [history])

  // Distribution data for histogram
  const distributionData = useMemo(() => {
    if (!history || history.length === 0) return []
    const ranges = [
      { range: '1-2x', min: 1, max: 2, count: 0 },
      { range: '2-5x', min: 2, max: 5, count: 0 },
      { range: '5-10x', min: 5, max: 10, count: 0 },
      { range: '10-50x', min: 10, max: 50, count: 0 },
      { range: '50-100x', min: 50, max: 100, count: 0 },
      { range: '100x+', min: 100, max: Infinity, count: 0 }
    ]

    history.forEach(round => {
      const range = ranges.find(r => round.multiplier >= r.min && round.multiplier < r.max)
      if (range) range.count++
    })

    return ranges.map(r => ({
      ...r,
      percentage: (r.count / history.length) * 100
    }))
  }, [history])

  return (
    <div className="min-h-screen">
      {/* Hero Section with Jetpack Theme */}
      <section className="relative overflow-hidden py-12 md:py-20">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/20 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse-slow" />

        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-4xl mx-auto">
            {/* Jetpack Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl mb-6 shadow-2xl shadow-primary-900/50">
              <Rocket className="w-10 h-10 text-white animate-fly" />
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="gradient-text text-glow">Lucky Jet</span>
              <span className="text-dark-100"> Tracker</span>
            </h1>

            <p className="text-lg md:text-xl text-dark-400 mb-8 max-w-2xl mx-auto">
              Real-time statistics and multiplier history for the popular Lucky Jet crash game.
              Track patterns, analyze data, and explore detailed statistics.
            </p>

            {/* Quick Info Badges */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-dark-800/80 border border-dark-700 rounded-full text-sm">
                <Shield className="w-4 h-4 text-primary-400" />
                <span className="text-dark-300">RTP: {formatRTP(LUCKY_JET_RTP)}</span>
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-dark-800/80 border border-dark-700 rounded-full text-sm">
                <Flame className="w-4 h-4 text-accent-400" />
                <span className="text-dark-300">Max: {formatNumber(LUCKY_JET_MAX_MULTIPLIER)}x</span>
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-dark-800/80 border border-dark-700 rounded-full text-sm">
                <Globe className="w-4 h-4 text-primary-400" />
                <span className="text-dark-300">Provider: {LUCKY_JET_PROVIDER}</span>
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-dark-800/80 border border-dark-700 rounded-full text-sm">
                <Users className="w-4 h-4 text-accent-400" />
                <span className="text-dark-300">Popular in CIS/Russia</span>
              </span>
            </div>

            {/* Connection Status */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
              isConnected
                ? 'bg-primary-900/30 border border-primary-700/50 text-primary-400'
                : 'bg-red-900/30 border border-red-700/50 text-red-400'
            }`}>
              <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-primary-400 animate-pulse' : 'bg-red-400'}`} />
              <span className="text-sm font-medium">
                {isConnected ? 'Live Feed Connected' : connectionError || 'Connecting...'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-12">
        {/* Stats Grid */}
        <section className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard
              icon={<Activity className="w-5 h-5" />}
              label="Last Multiplier"
              value={history[0] ? formatMultiplier(history[0].multiplier) : '-'}
              trend={history[0]?.multiplier >= 2 ? 'up' : 'down'}
              color="primary"
            />
            <StatCard
              icon={<BarChart3 className="w-5 h-5" />}
              label="Average (Session)"
              value={derivedStats ? formatMultiplier(derivedStats.average) : '-'}
              subValue={`${derivedStats?.count || 0} rounds`}
              color="primary"
            />
            <StatCard
              icon={<TrendingUp className="w-5 h-5" />}
              label="Highest (Session)"
              value={derivedStats ? formatMultiplier(derivedStats.max) : '-'}
              color="accent"
            />
            <StatCard
              icon={<Target className="w-5 h-5" />}
              label="Above 10x Rate"
              value={derivedStats && derivedStats.count > 0
                ? formatPercentage((derivedStats.above10x / derivedStats.count) * 100)
                : '-'}
              subValue={`${derivedStats?.above10x || 0} hits`}
              color="accent"
            />
          </div>
        </section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Multiplier Trend Chart */}
          <div className="card">
            <h3 className="text-lg font-semibold text-dark-100 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-400" />
              Multiplier Trend (Last 50 Rounds)
            </h3>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorMultiplier" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis
                    dataKey="index"
                    stroke="#64748b"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                  />
                  <YAxis
                    stroke="#64748b"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    domain={[0, 'auto']}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px'
                    }}
                    labelStyle={{ color: '#94a3b8' }}
                    formatter={(value) => [formatMultiplier(value), 'Multiplier']}
                  />
                  <Area
                    type="monotone"
                    dataKey="multiplier"
                    stroke="#10b981"
                    strokeWidth={2}
                    fill="url(#colorMultiplier)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-dark-500">
                Waiting for data...
              </div>
            )}
          </div>

          {/* Distribution Chart */}
          <div className="card">
            <h3 className="text-lg font-semibold text-dark-100 mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-accent-400" />
              Multiplier Distribution
            </h3>
            {distributionData.length > 0 && distributionData.some(d => d.count > 0) ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={distributionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis
                    dataKey="range"
                    stroke="#64748b"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                  />
                  <YAxis
                    stroke="#64748b"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    unit="%"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px'
                    }}
                    labelStyle={{ color: '#94a3b8' }}
                    formatter={(value, name, props) => [
                      `${props.payload.count} rounds (${value.toFixed(1)}%)`,
                      'Count'
                    ]}
                  />
                  <Bar dataKey="percentage" radius={[4, 4, 0, 0]}>
                    {distributionData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={index >= 4 ? '#f59e0b' : '#10b981'}
                        fillOpacity={0.8}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-dark-500">
                Waiting for data...
              </div>
            )}
          </div>
        </section>

        {/* Live Feed */}
        <section className="mb-8">
          <LiveFeed
            history={history}
            isConnected={isConnected}
            onRefresh={refresh}
          />
        </section>

        {/* Game Info Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* About Lucky Jet */}
          <div className="card">
            <h3 className="text-lg font-semibold text-dark-100 mb-4 flex items-center gap-2">
              <Rocket className="w-5 h-5 text-primary-400" />
              About Lucky Jet
            </h3>
            <div className="space-y-4 text-dark-400 text-sm">
              <p>
                Lucky Jet is a popular crash game developed by <strong className="text-dark-200">1Games</strong>,
                featuring a jetpack man flying through the sky. The game has gained significant popularity
                in the CIS region and Russia.
              </p>
              <p>
                Players place bets and watch as the multiplier increases. The goal is to cash out before
                the Lucky Jet character flies away. The multiplier can reach up to <strong className="text-accent-400">10,000x</strong>.
              </p>
              <div className="bg-dark-800/50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span>Return to Player (RTP)</span>
                  <span className="text-primary-400 font-mono">{formatRTP(LUCKY_JET_RTP)}</span>
                </div>
                <div className="flex justify-between">
                  <span>House Edge</span>
                  <span className="text-accent-400 font-mono">{formatHouseEdge(LUCKY_JET_RTP)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Maximum Multiplier</span>
                  <span className="text-accent-400 font-mono">{formatNumber(LUCKY_JET_MAX_MULTIPLIER)}x</span>
                </div>
                <div className="flex justify-between">
                  <span>Game Provider</span>
                  <span className="text-dark-200">{LUCKY_JET_PROVIDER}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="card border-accent-700/30">
            <h3 className="text-lg font-semibold text-dark-100 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-accent-400" />
              Important Information
            </h3>
            <div className="space-y-4">
              {/* Gambler's Fallacy Warning */}
              <div className="bg-accent-900/20 border border-accent-700/30 rounded-lg p-4">
                <h4 className="text-accent-400 font-semibold mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Understanding Randomness
                </h4>
                <p className="text-dark-400 text-sm">
                  <strong className="text-dark-200">Past results do NOT predict future outcomes.</strong> Each round is
                  independent and uses a provably fair random number generator. Believing that a certain outcome
                  is "due" is known as the gambler's fallacy - a cognitive bias that can lead to poor decisions.
                </p>
              </div>

              {/* RTP Explanation */}
              <div className="bg-dark-800/50 rounded-lg p-4">
                <h4 className="text-primary-400 font-semibold mb-2">What RTP Means</h4>
                <p className="text-dark-400 text-sm">
                  With a {formatRTP(LUCKY_JET_RTP)} RTP, the game returns an average of {LUCKY_JET_RTP} units for every
                  100 units wagered over the long term. This means the house edge is {formatHouseEdge(LUCKY_JET_RTP)}.
                  Individual sessions can vary significantly from this average.
                </p>
              </div>

              {/* Responsible Gambling */}
              <div className="bg-primary-900/20 border border-primary-700/30 rounded-lg p-4">
                <h4 className="text-primary-400 font-semibold mb-2">Play Responsibly</h4>
                <ul className="text-dark-400 text-sm space-y-1">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    Set a budget and stick to it
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    Never chase losses
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    Take regular breaks
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    Gambling should be entertainment, not income
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CIS Market Info */}
        <section className="card mb-8">
          <h3 className="text-lg font-semibold text-dark-100 mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary-400" />
            Popular in CIS Region
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-primary-900/50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-primary-400" />
              </div>
              <h4 className="font-semibold text-dark-200 mb-2">Large Player Base</h4>
              <p className="text-dark-500 text-sm">
                Lucky Jet has a massive following in Russia, Ukraine, Kazakhstan, and other CIS countries.
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-accent-900/50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-accent-400" />
              </div>
              <h4 className="font-semibold text-dark-200 mb-2">Fast-Paced Gameplay</h4>
              <p className="text-dark-500 text-sm">
                Quick rounds and instant results make it exciting for players seeking rapid action.
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-primary-900/50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Rocket className="w-6 h-6 text-primary-400" />
              </div>
              <h4 className="font-semibold text-dark-200 mb-2">Unique Jetpack Theme</h4>
              <p className="text-dark-500 text-sm">
                The jetpack man character and smooth animations create an engaging visual experience.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

/**
 * Statistics Card Component
 */
function StatCard({ icon, label, value, subValue, trend, color = 'primary' }) {
  const colorClasses = {
    primary: {
      icon: 'text-primary-400 bg-primary-900/50',
      value: 'text-primary-400'
    },
    accent: {
      icon: 'text-accent-400 bg-accent-900/50',
      value: 'text-accent-400'
    }
  }

  const colors = colorClasses[color]

  return (
    <div className="card-glow">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 ${colors.icon} rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
        {trend && (
          <span className={trend === 'up' ? 'text-primary-400' : 'text-red-400'}>
            {trend === 'up' ? (
              <TrendingUp className="w-5 h-5" />
            ) : (
              <TrendingUp className="w-5 h-5 rotate-180" />
            )}
          </span>
        )}
      </div>
      <div className={`text-2xl md:text-3xl font-bold ${colors.value} font-mono mb-1`}>
        {value}
      </div>
      <div className="text-sm text-dark-500">{label}</div>
      {subValue && (
        <div className="text-xs text-dark-600 mt-1">{subValue}</div>
      )}
    </div>
  )
}
