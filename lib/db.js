const { LESSONS } = require('@/lib/curriculum')

// In-memory progress store (ephemeral — resets on server restart)
// For MVP: progress is primarily client-side via localStorage
const progress = new Map()

module.exports = { LESSONS, progress }
