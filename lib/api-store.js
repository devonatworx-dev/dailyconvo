// Lightweight in-memory store — suitable for ephemeral serverless environments.
// Progress is primarily persisted client-side via localStorage.

const { LESSONS } = require('@/lib/curriculum')

// Module-level share store — survives within a single Lambda container instance
const shares = new Map()

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)]
  return code
}

module.exports = { LESSONS, shares, generateCode }
