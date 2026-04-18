import { spawn } from 'node:child_process'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const children = []
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const viteEntry = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js')
const backendHealthUrl = 'http://127.0.0.1:3101/api/health'

const run = (label, scriptPath, args = []) => {
  const child = spawn(process.execPath, [scriptPath, ...args], {
    stdio: 'pipe',
    cwd: rootDir,
    env: process.env,
  })

  child.stdout.on('data', (chunk) => {
    process.stdout.write(`[${label}] ${chunk}`)
  })

  child.stderr.on('data', (chunk) => {
    process.stderr.write(`[${label}] ${chunk}`)
  })

  child.on('exit', (code) => {
    if (code !== 0) {
      process.exitCode = code || 1
    }
  })

  child.on('error', (error) => {
    process.stderr.write(`[${label}] Failed to start: ${error.message}\n`)
    process.exitCode = 1
  })

  children.push(child)
  return child
}

const isBackendRunning = async () => {
  try {
    const response = await fetch(backendHealthUrl)
    return response.ok
  } catch {
    return false
  }
}

if (await isBackendRunning()) {
  process.stdout.write('[backend] Existing backend detected on http://127.0.0.1:3101, reusing it.\n')
} else {
  run('backend', path.join(rootDir, 'backend', 'server.js'))
}

run('frontend', viteEntry)

const shutdown = () => {
  children.forEach((child) => {
    if (!child.killed) {
      child.kill()
    }
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
