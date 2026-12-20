Run `npm start` with Python 3 installed. Open http://127.0.0.1:5173/ or visit /admin/ directly.
Read .admin-login for the username and generated password. Run `npm run setup` to replace them and regenerate public/login.js. Run `node test.js` for simulated interaction tests.

Edit public/questions.js for the invitation, follow-ups and choices. Publish only public/ at the root of an HTTPS static site.

The login is a visual privacy screen. Anyone with browser access can read or change localStorage. History is local to the same browser profile and origin, and clearing site data erases it. Without a form ID, sharing or copying answers is voluntary.

## Automatic email on Vercel

Create a form at https://formspree.io/register and verify the notification email. Copy the ID after /f/ into public/config.js. Deploy the project root to Vercel using Other. Only public/ is served. The form ID is public and anyone can submit to it. Never include a private API key.

With an ID set, completing either path automatically submits the current visit's button labels, timestamps and submitted answers to Formspree. Reloading starts a new visit. No drafts or abandoned visits are emailed. The admin page still reads only local history. With an empty ID the manual sharing behavior above applies.
