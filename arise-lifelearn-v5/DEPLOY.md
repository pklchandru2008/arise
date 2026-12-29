# Upload to GitHub and deploy on Vercel (safe, does not touch the live site)

The live site stays on `main` until you test the new version. The new version goes to a separate branch.

## 1. Get the repo on your Mac

    cd ~/Desktop
    git clone https://github.com/pklchandru2008/arise.git
    cd arise
    git checkout -b v2-react

## 2. Copy the project files in

Unzip `arise-lifelearn-v2.zip`. Copy everything inside its folder into the `arise` folder,
replacing `index.html` when asked. (Your old index.html is kept at `public/legacy-landing.html`.)

Then:

    npm install
    npm run build      # must finish with no errors

Optional: `npm run dev` and open http://localhost:5173 to test.

## 3. Push the branch

    git add .
    git commit -m "LifeLearn v2: React + Vite multi-page app"
    git push -u origin v2-react

## 4. Test on Vercel

Vercel automatically builds every branch. Open the Vercel dashboard, select `arise`,
and open the preview deployment for `v2-react`. Test:

- Home loads and the Join form saves a row in your Google Sheet.
- Sign up, then log in, then open every menu item.
- Log out and try `/dashboard`: you should be sent to `/login`.
- Refresh on a sub-page such as `/learn/cyber`: it should still load (vercel.json handles this).

## 5. Go live

When the preview works, merge on GitHub: open a Pull Request from `v2-react` into `main`, then Merge.
Vercel will publish `main` automatically. If you ever need to undo, revert the merge commit.

## Vercel project settings (check once)

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

These are already in `vercel.json`, so Vercel should detect them automatically.
