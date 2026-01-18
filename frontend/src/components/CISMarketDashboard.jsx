import React, { useState, useMemo } from 'react';

/**
 * CIS Market Dashboard - Lucky Jet Regional Analysis
 * Features tailored for Russian/CIS market where Lucky Jet dominates
 */
export function CISMarketDashboard({ rtp = 97 }) {
  const [selectedCurrency, setSelectedCurrency] = useState('RUB');
  const [betAmount, setBetAmount] = useState(100);
  const [language, setLanguage] = useState('en');

  const currencies = {
    RUB: { symbol: '₽', name: 'Russian Ruble', rate: 90 },
    UAH: { symbol: '₴', name: 'Ukrainian Hryvnia', rate: 37 },
    KZT: { symbol: '₸', name: 'Kazakh Tenge', rate: 450 },
    UZS: { symbol: 'сўм', name: 'Uzbek Som', rate: 12500 },
    USD: { symbol: '$', name: 'US Dollar', rate: 1 }
  };

  const translations = {
    en: {
      title: 'CIS Market Dashboard',
      subtitle: 'Lucky Jet Regional Analysis',
      popularity: 'Regional Popularity',
      currency: 'Currency',
      bet: 'Bet Amount',
      convert: 'Convert to USD',
      platforms: 'Popular Platforms in CIS',
      warning: 'Gambling is restricted in some CIS countries. Check local laws.',
      houseEdge: 'House Edge',
      expectedLoss: 'Expected Loss per 100 bets'
    },
    ru: {
      title: 'Панель рынка СНГ',
      subtitle: 'Региональный анализ Lucky Jet',
      popularity: 'Региональная популярность',
      currency: 'Валюта',
      bet: 'Сумма ставки',
      convert: 'Конвертировать в USD',
      platforms: 'Популярные платформы в СНГ',
      warning: 'Азартные игры ограничены в некоторых странах СНГ. Проверьте местные законы.',
      houseEdge: 'Преимущество казино',
      expectedLoss: 'Ожидаемые потери на 100 ставок'
    }
  };

  const t = translations[language];
  const currency = currencies[selectedCurrency];

  const calculations = useMemo(() => {
    const usdBet = betAmount / currency.rate;
    const houseEdge = 100 - rtp;
    const expectedLossPer100 = (betAmount * 100 * houseEdge) / 100;
    const expectedLossUSD = expectedLossPer100 / currency.rate;

    return {
      usdBet,
      houseEdge,
      expectedLossPer100,
      expectedLossUSD
    };
  }, [betAmount, currency.rate, rtp]);

  const platforms = [
    { name: '1win', popularity: 95, countries: ['RU', 'UA', 'KZ', 'UZ'], features: ['Lucky Jet Original', 'VK Login', 'Рuble Support'] },
    { name: '1xBet', popularity: 88, countries: ['RU', 'KZ', 'BY'], features: ['Multiple Games', 'Telegram Bot', 'Fast Payouts'] },
    { name: 'Pin-Up', popularity: 82, countries: ['RU', 'UA', 'AZ'], features: ['Lucky Jet Clone', 'Android App', 'Live Support'] },
    { name: 'Mostbet', popularity: 75, countries: ['RU', 'UZ', 'BD'], features: ['Jet Game', 'QIWI Support', 'Low Limits'] }
  ];

  const regionalStats = [
    { country: 'Russia', flag: '🇷🇺', players: '45%', avgBet: '₽500', peakHours: '19:00-23:00 MSK' },
    { country: 'Ukraine', flag: '🇺🇦', players: '22%', avgBet: '₴200', peakHours: '20:00-00:00 EET' },
    { country: 'Kazakhstan', flag: '🇰🇿', players: '15%', avgBet: '₸2000', peakHours: '21:00-01:00 ALMT' },
    { country: 'Uzbekistan', flag: '🇺🇿', players: '10%', avgBet: '50000 сўм', peakHours: '20:00-00:00 UZT' },
    { country: 'Other CIS', flag: '🌍', players: '8%', avgBet: 'Varies', peakHours: 'Evening local' }
  ];

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-2xl">🚀</span>
          {t.title}
          <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded ml-2">СНГ</span>
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1 rounded text-sm ${language === 'en' ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300'}`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('ru')}
            className={`px-3 py-1 rounded text-sm ${language === 'ru' ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300'}`}
          >
            RU
          </button>
        </div>
      </div>

      <p className="text-gray-400 mb-6">{t.subtitle}</p>

      {/* Currency Converter */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-3">{t.convert}</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-gray-400 text-xs mb-1">{t.currency}</label>
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
            >
              {Object.entries(currencies).map(([code, curr]) => (
                <option key={code} value={code}>{code} - {curr.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">{t.bet}</label>
            <div className="relative">
              <input
                type="number"
                value={betAmount}
                onChange={(e) => setBetAmount(parseFloat(e.target.value) || 0)}
                className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white pr-8"
              />
              <span className="absolute right-3 top-2 text-gray-500">{currency.symbol}</span>
            </div>
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">USD Value</label>
            <div className="bg-gray-800 rounded px-3 py-2 text-green-400 font-bold">
              ${calculations.usdBet.toFixed(2)}
            </div>
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">{t.houseEdge}</label>
            <div className="bg-gray-800 rounded px-3 py-2 text-red-400 font-bold">
              {calculations.houseEdge}%
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-red-900/30 border border-red-600/50 rounded">
          <p className="text-red-400 text-sm">
            <strong>{t.expectedLoss}:</strong> {currency.symbol}{calculations.expectedLossPer100.toFixed(0)} (${calculations.expectedLossUSD.toFixed(2)})
          </p>
        </div>
      </div>

      {/* Regional Popularity */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-3">{t.popularity}</h4>
        <div className="space-y-3">
          {regionalStats.map((region, idx) => (
            <div key={idx} className="flex items-center gap-4 bg-gray-800 rounded-lg p-3">
              <span className="text-2xl">{region.flag}</span>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-white font-medium">{region.country}</span>
                  <span className="text-purple-400 font-bold">{region.players}</span>
                </div>
                <div className="flex gap-4 text-xs text-gray-400">
                  <span>Avg Bet: {region.avgBet}</span>
                  <span>Peak: {region.peakHours}</span>
                </div>
              </div>
              <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-500"
                  style={{ width: region.players }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Platforms */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-3">{t.platforms}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {platforms.map((platform, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-bold">{platform.name}</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{ width: `${platform.popularity}%` }}
                    />
                  </div>
                  <span className="text-green-400 text-sm">{platform.popularity}%</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mb-2">
                {platform.countries.map((c, i) => (
                  <span key={i} className="px-2 py-0.5 bg-gray-700 text-gray-300 text-xs rounded">
                    {c}
                  </span>
                ))}
              </div>
              <div className="text-xs text-gray-500">
                {platform.features.join(' • ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 1win Special Section */}
      <div className="bg-purple-900/30 border border-purple-600/50 rounded-lg p-4 mb-6">
        <h4 className="text-purple-400 font-bold mb-2 flex items-center gap-2">
          <span>🎰</span> Lucky Jet & 1win
        </h4>
        <p className="text-gray-300 text-sm mb-3">
          Lucky Jet was created by 1Games specifically for 1win casino. While similar to Aviator,
          it has become the dominant crash game in Russian-speaking markets.
        </p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gray-800 rounded p-2">
            <div className="text-2xl font-bold text-purple-400">97%</div>
            <div className="text-xs text-gray-500">Same RTP as Aviator</div>
          </div>
          <div className="bg-gray-800 rounded p-2">
            <div className="text-2xl font-bold text-yellow-400">200x</div>
            <div className="text-xs text-gray-500">Max Multiplier</div>
          </div>
          <div className="bg-gray-800 rounded p-2">
            <div className="text-2xl font-bold text-green-400">#1</div>
            <div className="text-xs text-gray-500">in CIS Region</div>
          </div>
        </div>
      </div>

      {/* Legal Warning */}
      <div className="p-3 bg-yellow-900/30 border border-yellow-600/50 rounded-lg">
        <p className="text-yellow-400 text-sm">
          <strong>⚠️ {language === 'ru' ? 'Внимание' : 'Warning'}:</strong> {t.warning}
        </p>
      </div>
    </div>
  );
}

export default CISMarketDashboard;
