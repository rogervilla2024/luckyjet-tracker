import { Outlet, Link } from 'react-router-dom'
import { Footer } from '../../../../shared-core/components/footer/Footer'
import { Rocket, BarChart3, History, Settings, ExternalLink, AlertTriangle, Shield } from 'lucide-react'
import { SchemaMarkup } from '../../../../shared-core/components/SchemaMarkup'

export default 
// Game configuration for SEO
const GAME_SEO = {
  name: 'Lucky Jet',
  provider: '1Games',
  rtp: 97,
  domain: 'luckyjettracker.com',
  maxMultiplier: '200x',
  description: 'Real-time Lucky Jet statistics tracker with live multiplier data, RTP analysis, and historical patterns.'
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Schema.org SEO Markup */}
      <SchemaMarkup game={GAME_SEO} />

      {/* Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-dark-700/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-900/30 group-hover:shadow-primary-800/50 transition-shadow">
                  <Rocket className="w-6 h-6 text-white jetpack-icon" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary-400 rounded-full animate-ping" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">Lucky Jet Tracker</h1>
                <p className="text-xs text-dark-500">Real-time Statistics</p>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              <Link
                to="/"
                className="flex items-center gap-2 px-4 py-2 text-dark-300 hover:text-primary-400 hover:bg-dark-800/50 rounded-lg transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
                <span>Live Stats</span>
              </Link>
              <Link
                to="/history"
                className="flex items-center gap-2 px-4 py-2 text-dark-300 hover:text-primary-400 hover:bg-dark-800/50 rounded-lg transition-colors"
              >
                <History className="w-4 h-4" />
                <span>History</span>
              </Link>
              <Link
                to="/settings"
                className="flex items-center gap-2 px-4 py-2 text-dark-300 hover:text-primary-400 hover:bg-dark-800/50 rounded-lg transition-colors"
              >
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </Link>
            </nav>

            {/* Live Status */}
            <div className="flex items-center gap-4">
              <div className="live-indicator text-sm text-primary-400 font-medium">
                <span>LIVE</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Responsible Gambling Warning */}
      <div className="bg-accent-900/20 border-t border-accent-700/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="text-accent-400 font-semibold mb-1">Responsible Gambling Warning</p>
              <p className="text-dark-400">
                Gambling can be addictive. Please play responsibly. If you or someone you know has a gambling problem,
                please seek help. This tool is for informational purposes only and does not encourage gambling.
                Past results do not predict future outcomes - the gambler's fallacy is a cognitive bias.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer
        gameName="Lucky Jet"
        gameEmoji="🧑‍🚀"
        domain="luckyjettracker.com"
        primaryColor="#059669"
        botUsername="LuckyJetTrackerBot"
        rtp={97}
        provider="1Games"
      />
    </div>
  )
}
