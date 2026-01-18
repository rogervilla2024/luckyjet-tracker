import React, { useState, useMemo } from 'react';

/**
 * Lucky Man Tracker - Lucky Jet Character Animation & Streak Tracker
 * The jetpack man mascot is unique to Lucky Jet
 */
export function LuckyManTracker({ rtp = 97 }) {
  const [currentStreak, setCurrentStreak] = useState([]);
  const [isFlying, setIsFlying] = useState(false);
  const [betAmount, setBetAmount] = useState(100);
  const [autoCashout, setAutoCashout] = useState(2.0);
  const [stats, setStats] = useState({ rounds: 0, wins: 0, profit: 0, bestStreak: 0 });

  // Generate random crash point (97% RTP simulation)
  const generateCrash = () => {
    const random = Math.random();
    // House edge formula for 97% RTP
    const crash = Math.max(1.0, 0.97 / (1 - random));
    return Math.min(crash, 200); // Lucky Jet max is typically 200x
  };

  // Simulate a round
  const simulateRound = () => {
    if (isFlying) return;
    setIsFlying(true);

    const crashPoint = generateCrash();
    const won = crashPoint >= autoCashout;
    const profit = won ? betAmount * (autoCashout - 1) : -betAmount;

    // Animate the flight
    setTimeout(() => {
      setIsFlying(false);

      const newResult = {
        crash: crashPoint,
        won,
        profit,
        target: autoCashout,
        timestamp: Date.now()
      };

      setCurrentStreak(prev => {
        const newStreak = [newResult, ...prev].slice(0, 50);
        return newStreak;
      });

      // Calculate win streak
      let winStreak = 0;
      for (const r of [newResult, ...currentStreak]) {
        if (r.won) winStreak++;
        else break;
      }

      setStats(prev => ({
        rounds: prev.rounds + 1,
        wins: prev.wins + (won ? 1 : 0),
        profit: prev.profit + profit,
        bestStreak: Math.max(prev.bestStreak, winStreak)
      }));
    }, 1500 + Math.random() * 2000);
  };

  // Quick simulation
  const quickSimulate = (count) => {
    for (let i = 0; i < count; i++) {
      const crashPoint = generateCrash();
      const won = crashPoint >= autoCashout;
      const profit = won ? betAmount * (autoCashout - 1) : -betAmount;

      setCurrentStreak(prev => [{
        crash: crashPoint,
        won,
        profit,
        target: autoCashout,
        timestamp: Date.now() - (count - i) * 1000
      }, ...prev].slice(0, 50));

      setStats(prev => ({
        rounds: prev.rounds + 1,
        wins: prev.wins + (won ? 1 : 0),
        profit: prev.profit + profit,
        bestStreak: prev.bestStreak // Can't track accurately in quick mode
      }));
    }
  };

  // Calculate probability
  const winProbability = useMemo(() => {
    return ((rtp / 100) / autoCashout) * 100;
  }, [autoCashout, rtp]);

  // Expected value
  const expectedValue = useMemo(() => {
    const winProb = (rtp / 100) / autoCashout;
    const ev = (winProb * betAmount * (autoCashout - 1)) - ((1 - winProb) * betAmount);
    return ev;
  }, [autoCashout, betAmount, rtp]);

  // Get streak color
  const getStreakColor = (won) => won ? 'bg-green-600' : 'bg-red-600';

  // Lucky Man animation states
  const luckyManStates = {
    idle: '🧑‍🚀',
    flying: '🚀',
    win: '🎉',
    lose: '💥'
  };

  const currentState = isFlying ? 'flying' :
    currentStreak[0]?.won ? 'win' :
    currentStreak.length > 0 ? 'lose' : 'idle';

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">🧑‍🚀</span>
        Lucky Man Tracker
        <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded ml-2">LUCKY JET</span>
      </h3>

      {/* Lucky Man Animation Area */}
      <div className="bg-gradient-to-b from-purple-900 to-gray-900 rounded-lg p-8 mb-6 relative overflow-hidden">
        <div className={`text-center transition-all duration-500 ${isFlying ? 'animate-bounce' : ''}`}>
          <div className="text-8xl mb-4">
            {luckyManStates[currentState]}
          </div>
          {isFlying ? (
            <div className="text-purple-400 text-2xl font-bold animate-pulse">
              Flying...
            </div>
          ) : currentStreak[0] ? (
            <div className={`text-2xl font-bold ${currentStreak[0].won ? 'text-green-400' : 'text-red-400'}`}>
              {currentStreak[0].won ? `WON @ ${currentStreak[0].target}x` : `CRASHED @ ${currentStreak[0].crash.toFixed(2)}x`}
            </div>
          ) : (
            <div className="text-gray-400">Ready to fly!</div>
          )}
        </div>

        {/* Jetpack exhaust animation */}
        {isFlying && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <div className="flex gap-1">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-3 h-8 bg-gradient-to-t from-orange-500 to-yellow-300 rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-gray-400 text-xs mb-1">Bet Amount</label>
          <input
            type="number"
            value={betAmount}
            onChange={(e) => setBetAmount(parseFloat(e.target.value) || 1)}
            disabled={isFlying}
            className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white"
          />
        </div>
        <div>
          <label className="block text-gray-400 text-xs mb-1">Auto Cashout</label>
          <input
            type="number"
            step="0.1"
            value={autoCashout}
            onChange={(e) => setAutoCashout(parseFloat(e.target.value) || 1.1)}
            disabled={isFlying}
            className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white"
          />
        </div>
        <div>
          <label className="block text-gray-400 text-xs mb-1">Win Probability</label>
          <div className={`bg-gray-900 rounded px-3 py-2 font-bold ${
            winProbability > 50 ? 'text-green-400' : 'text-red-400'
          }`}>
            {winProbability.toFixed(1)}%
          </div>
        </div>
        <div>
          <label className="block text-gray-400 text-xs mb-1">Expected Value</label>
          <div className={`bg-gray-900 rounded px-3 py-2 font-bold ${
            expectedValue >= 0 ? 'text-green-400' : 'text-red-400'
          }`}>
            {expectedValue >= 0 ? '+' : ''}{expectedValue.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={simulateRound}
          disabled={isFlying}
          className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white rounded-lg font-bold"
        >
          {isFlying ? 'Flying...' : 'FLY! 🚀'}
        </button>
        <button
          onClick={() => quickSimulate(10)}
          disabled={isFlying}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg font-medium"
        >
          10x Quick
        </button>
        <button
          onClick={() => quickSimulate(100)}
          disabled={isFlying}
          className="px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white rounded-lg font-medium"
        >
          100x Quick
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-900 rounded-lg p-4 text-center">
          <div className="text-xs text-gray-400">Total Rounds</div>
          <div className="text-2xl font-bold text-white">{stats.rounds}</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-4 text-center">
          <div className="text-xs text-gray-400">Win Rate</div>
          <div className={`text-2xl font-bold ${
            stats.rounds > 0 && (stats.wins / stats.rounds) >= 0.5 ? 'text-green-400' : 'text-red-400'
          }`}>
            {stats.rounds > 0 ? ((stats.wins / stats.rounds) * 100).toFixed(1) : 0}%
          </div>
        </div>
        <div className="bg-gray-900 rounded-lg p-4 text-center">
          <div className="text-xs text-gray-400">Total Profit</div>
          <div className={`text-2xl font-bold ${stats.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {stats.profit >= 0 ? '+' : ''}{stats.profit.toFixed(0)}
          </div>
        </div>
        <div className="bg-gray-900 rounded-lg p-4 text-center">
          <div className="text-xs text-gray-400">Best Win Streak</div>
          <div className="text-2xl font-bold text-yellow-400">{stats.bestStreak}</div>
        </div>
      </div>

      {/* Recent Results */}
      {currentStreak.length > 0 && (
        <div className="bg-gray-900 rounded-lg p-4 mb-4">
          <h4 className="text-white font-medium mb-2">Recent Flights</h4>
          <div className="flex flex-wrap gap-2">
            {currentStreak.slice(0, 20).map((result, idx) => (
              <div
                key={idx}
                className={`px-3 py-1 rounded-lg text-sm font-bold ${getStreakColor(result.won)} text-white`}
                title={`Target: ${result.target}x, Crashed: ${result.crash.toFixed(2)}x`}
              >
                {result.crash.toFixed(2)}x
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lucky Jet vs Aviator */}
      <div className="bg-gray-900 rounded-lg p-4">
        <h4 className="text-white font-medium mb-2">Lucky Jet vs Aviator</h4>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div></div>
          <div className="text-center text-purple-400 font-bold">Lucky Jet</div>
          <div className="text-center text-red-400 font-bold">Aviator</div>

          <div className="text-gray-400">Provider</div>
          <div className="text-center text-white">1Games</div>
          <div className="text-center text-white">Spribe</div>

          <div className="text-gray-400">RTP</div>
          <div className="text-center text-green-400">97%</div>
          <div className="text-center text-green-400">97%</div>

          <div className="text-gray-400">Max Multiplier</div>
          <div className="text-center text-white">200x</div>
          <div className="text-center text-white">10,000x</div>

          <div className="text-gray-400">Theme</div>
          <div className="text-center text-white">🧑‍🚀 Jetpack Man</div>
          <div className="text-center text-white">✈️ Airplane</div>

          <div className="text-gray-400">Primary Market</div>
          <div className="text-center text-white">🇷🇺 CIS</div>
          <div className="text-center text-white">🌍 Global</div>

          <div className="text-gray-400">Bet Slots</div>
          <div className="text-center text-white">1 slot</div>
          <div className="text-center text-white">2 slots</div>
        </div>
      </div>
    </div>
  );
}

export default LuckyManTracker;
