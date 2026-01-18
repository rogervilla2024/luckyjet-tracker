/**
 * Format a multiplier value with appropriate decimal places
 * @param {number} value - The multiplier value
 * @param {number} decimals - Number of decimal places (default: 2)
 * @returns {string} Formatted multiplier string
 */
export function formatMultiplier(value, decimals = 2) {
  if (value === null || value === undefined) return '-'
  return `${parseFloat(value).toFixed(decimals)}x`
}

/**
 * Get the CSS class for a multiplier based on its value
 * @param {number} value - The multiplier value
 * @returns {string} CSS class name
 */
export function getMultiplierClass(value) {
  if (value >= 100) return 'multiplier-mega'
  if (value >= 10) return 'multiplier-high'
  if (value >= 2) return 'multiplier-medium'
  return 'multiplier-low'
}

/**
 * Get the color for a multiplier (for charts)
 * @param {number} value - The multiplier value
 * @returns {string} Hex color code
 */
export function getMultiplierColor(value) {
  if (value >= 100) return '#f59e0b'  // accent
  if (value >= 10) return '#10b981'   // primary
  if (value >= 2) return '#34d399'    // primary light
  return '#3b82f6'                     // blue
}

/**
 * Format a large number with K, M suffix
 * @param {number} value - The number to format
 * @returns {string} Formatted number string
 */
export function formatNumber(value) {
  if (value === null || value === undefined) return '-'
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
  return value.toLocaleString()
}

/**
 * Format percentage
 * @param {number} value - The percentage value (0-100)
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted percentage string
 */
export function formatPercentage(value, decimals = 1) {
  if (value === null || value === undefined) return '-'
  return `${parseFloat(value).toFixed(decimals)}%`
}

/**
 * Format a timestamp to relative time
 * @param {string|Date} timestamp - The timestamp
 * @returns {string} Relative time string
 */
export function formatRelativeTime(timestamp) {
  const now = new Date()
  const date = new Date(timestamp)
  const diff = Math.floor((now - date) / 1000)

  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

/**
 * Format timestamp to local time string
 * @param {string|Date} timestamp - The timestamp
 * @returns {string} Formatted time string
 */
export function formatTime(timestamp) {
  const date = new Date(timestamp)
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  })
}

/**
 * Format timestamp to full date and time
 * @param {string|Date} timestamp - The timestamp
 * @returns {string} Formatted date time string
 */
export function formatDateTime(timestamp) {
  const date = new Date(timestamp)
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  })
}

/**
 * Calculate statistics from an array of multipliers
 * @param {number[]} multipliers - Array of multiplier values
 * @returns {Object} Statistics object
 */
export function calculateStats(multipliers) {
  if (!multipliers || multipliers.length === 0) {
    return {
      average: 0,
      median: 0,
      max: 0,
      min: 0,
      count: 0,
      above2x: 0,
      above10x: 0,
      above100x: 0
    }
  }

  const sorted = [...multipliers].sort((a, b) => a - b)
  const sum = multipliers.reduce((acc, val) => acc + val, 0)
  const mid = Math.floor(sorted.length / 2)

  return {
    average: sum / multipliers.length,
    median: sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2,
    max: sorted[sorted.length - 1],
    min: sorted[0],
    count: multipliers.length,
    above2x: multipliers.filter(m => m >= 2).length,
    above10x: multipliers.filter(m => m >= 10).length,
    above100x: multipliers.filter(m => m >= 100).length
  }
}

/**
 * Format RTP (Return to Player)
 * @param {number} value - RTP value (e.g., 97)
 * @returns {string} Formatted RTP string
 */
export function formatRTP(value = 97) {
  return `${value.toFixed(2)}%`
}

/**
 * Format house edge
 * @param {number} rtp - RTP value (e.g., 97)
 * @returns {string} Formatted house edge string
 */
export function formatHouseEdge(rtp = 97) {
  return `${(100 - rtp).toFixed(2)}%`
}
