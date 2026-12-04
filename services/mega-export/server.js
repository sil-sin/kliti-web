const { execFile } = require('node:child_process')
const http = require('node:http')
const { promisify } = require('node:util')

const run = promisify(execFile)
const { email, password } = JSON.parse(process.env.MEGA)
const LINK = /https:\/\/mega\.nz\/folder\/[^\s)]+/

const mega = (command, ...args) =>
  run(`mega-${command}`, args, { timeout: 300_000 })

const login = async () => {
  await mega('logout').catch(() => {})
  // execFile errors include the arguments, so never rethrow them: they hold the password
  await mega('login', email, password).catch((error) => {
    throw new Error(`mega-login failed: ${error.stderr || error.code}`)
  })
}

// MEGAcmd adds the share key to files it moves into a shared folder; megajs does not,
// which leaves them undecryptable through the folder link
const deliver = async (target, files) => {
  await login()
  try {
    // fails when the folder exists; a real problem surfaces in the first mv
    await mega('mkdir', '-p', target).catch(() => {})
    for (const file of files) await mega('mv', file, `${target}/`)
    const { stdout } = await mega('export', '-a', '-f', target).catch(() =>
      mega('export', target)
    )
    const link = stdout.match(LINK)?.[0]
    if (!link) throw new Error(`no folder link for ${target}`)
    return link
  } finally {
    await mega('logout').catch(() => {})
  }
}

const isPath = (value) => typeof value === 'string' && value.startsWith('/')

http
  .createServer(async (req, res) => {
    if (req.method !== 'POST') return res.writeHead(405).end()
    let body = ''
    for await (const chunk of req) body += chunk
    try {
      const { target, files } = JSON.parse(body)
      if (!isPath(target) || !Array.isArray(files) || !files.every(isPath))
        throw new Error('invalid request')
      const link = await deliver(target, files)
      res
        .writeHead(200, { 'content-type': 'application/json' })
        .end(JSON.stringify({ link }))
    } catch (error) {
      console.error(error.message)
      res
        .writeHead(500, { 'content-type': 'application/json' })
        .end(JSON.stringify({ error: error.message }))
    }
  })
  .listen(Number(process.env.PORT) || 8080)
