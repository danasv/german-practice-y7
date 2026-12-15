# German Practice (SB6 + SB7)

A Duolingo-style German vocab app as a website that can be installed on a phone.
- It works offline once it's been opened.
- Progress saves to Supabase, so it follows the learner between the phone and the computer.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `config.js` | Your Supabase URL and key go here |
| `supabase-setup.sql` | Creates the progress table (run once) |
| `manifest.webmanifest`, `sw.js`, `icon-*.png`, `apple-touch-icon.png` | Make it installable and let it work offline |

## 1. Set up Supabase (free tier is plenty)

1. Create a new project at supabase.com.
2. Open the **SQL Editor**, paste in all of `supabase-setup.sql` and run it.
3. Optional but easier: in the Authentication settings for the Email provider, turn **off** "Confirm email". The learner can then sign in straight away without clicking a link in an email.
4. In the project's **API** settings, copy the **Project URL** and the **anon / publishable** key.
5. Paste both into `config.js`.
   - The anon key is meant to be public. Row Level Security stops anyone reading someone else's row.
   - Never use the `service_role` / secret key here.

## 2. Put it online (needs https to install)

Any static host works. You don't need a build step: upload the folder as it is.
- **GitHub Pages:** push the folder to a repo, then turn on Pages for the main branch.
- **Netlify or Vercel:** create a site and upload or drag in the folder.
- **Cloudflare Pages:** same as Netlify or Vercel.

## 3. Install on the phone

- **iPhone:** open the site in **Safari** → Share button → **Add to Home Screen**.
- **Android:** open the site in **Chrome** → ⋮ menu → **Install app** (or **Add to Home screen**).

## 4. Sign in and bring the old progress across

1. In the app, go to **Menu → Account → Create account** and use one email and password for the learner.
2. To keep existing progress: in the old app file or link, go to **Menu → Copy my progress code**. Then in the new app, paste it into **Menu → Load this progress**. It syncs to the account by itself.
3. Sign in with the same email and password on the phone and the computer.

## Updating the app later

1. Replace `index.html`. Keep your `config.js`.
2. Change `CACHE` in `sw.js` (for example `v1` → `v2`) so phones fetch the new version.
3. The update shows up the next time the app is opened, or the time after.
