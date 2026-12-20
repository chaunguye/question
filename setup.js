import {randomBytes, pbkdf2Sync} from 'node:crypto'
import {writeFileSync} from 'node:fs'
const user='admin', password=randomBytes(12).toString('base64url'),salt=randomBytes(16).toString('hex')
const hash=pbkdf2Sync(user+'\n'+password,salt,150000,32,'sha256').toString('hex')
writeFileSync('public/login.js','export default '+JSON.stringify({salt,hash})+'\n')
writeFileSync('.admin-login',user+'\n'+password+'\n',{mode:0o600})
console.log('New login saved in .admin-login')
