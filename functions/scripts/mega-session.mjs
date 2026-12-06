// Logs in to Mega once and prints a session for the MEGA_SESSION secret. Run it again after a
// password change, because that ends the session:
//   node functions/scripts/mega-session.mjs | gcloud secrets versions add MEGA_SESSION --data-file=- --project kliti-web
import { Storage } from 'megajs'
import { createInterface } from 'node:readline/promises'

// prompts go to stderr, so only the session reaches the pipe
const ask = async (prompt) => {
  const rl = createInterface({ input: process.stdin, output: process.stderr })
  const answer = await rl.question(prompt)
  rl.close()
  return answer
}

// raw mode keeps the typed password off the screen
const askHidden = (prompt) =>
  new Promise((resolve) => {
    const { stdin } = process
    let value = ''
    const onData = (chunk) => {
      for (const char of chunk) {
        if (char === '\u0003') process.exit(1)
        if (char === '\r' || char === '\n') {
          stdin.off('data', onData)
          stdin.setRawMode(false)
          stdin.pause()
          process.stderr.write('\n')
          return resolve(value)
        }
        value = char === '\u007f' ? value.slice(0, -1) : value + char
      }
    }
    process.stderr.write(prompt)
    stdin.setRawMode(true)
    stdin.setEncoding('utf8')
    stdin.on('data', onData)
    stdin.resume()
  })

const email = await ask('Mega email: ')
const password = await askHidden('Mega password: ')
const secondFactorCode =
  (await ask('2FA code (empty if 2FA is off): ')) || undefined

// never close() the storage: that logs the session out
const storage = await new Storage({
  email,
  password,
  secondFactorCode,
  autoload: false,
  keepalive: false
}).ready
const session = storage.toJSON()
delete session.options.secondFactorCode
process.stdout.write(JSON.stringify(session))
