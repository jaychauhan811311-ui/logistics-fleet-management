import { spawn } from 'node:child_process'

const children = []

const run = (label, command, args) => {
  const child = spawn(command, args, {
    stdio: 'pipe',
    shell: true,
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

  children.push(child)
  return child
}

run('backend', 'node', ['backend/server.js'])
run('frontend', 'vite', [])

const shutdown = () => {
  children.forEach((child) => {
    if (!child.killed) {
      child.kill()
    }
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
