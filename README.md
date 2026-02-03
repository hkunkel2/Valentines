# Valentine's Website 💕

A fun, interactive Valentine's Day website built with React to ask that special someone to be your valentine!

## Features

- Interactive "No" button that moves away when you try to click it
- The "No" button changes text each time you try to click it ("Are you sure?", "Really?", etc.)
- Celebration screen with animated hearts when "Yes" is clicked
- Beautiful gradient background and smooth animations
- Mobile responsive design

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Deploy to GitHub Pages

1. First, update `vite.config.js` to set the base path to your repository name:

```js
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',
})
```

2. Install gh-pages:

```bash
npm install --save-dev gh-pages
```

3. Add these scripts to your `package.json`:

```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

4. Initialize git repository and push to GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo-name.git
git push -u origin main
```

5. Deploy to GitHub Pages:

```bash
npm run deploy
```

6. Go to your repository settings on GitHub, navigate to "Pages", and make sure the source is set to the `gh-pages` branch.

Your site will be live at: `https://yourusername.github.io/your-repo-name/`

## Customization

You can customize the website by editing:
- `src/App.jsx` - Change the text, nickname, or behavior
- `src/App.css` - Modify colors, animations, and styling
