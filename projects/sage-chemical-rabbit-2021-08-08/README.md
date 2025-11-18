# Mustache Starter App

[Mustache](https://mustache.github.io/) is a templating language that makes it easy to insert dynamic data into a page. You can use this with Express to insert info into your page. This starter uses [Mustachejs](https://github.com/janl/mustache.js) which is a Javascript focused impletentation of the language.

## File Structure

On the front-end,

- `views/index.html` is the markup. You'll see places where data is inserted using the Mustache `{{data}}` syntax.
- `views/partials/..` contains reusable pieces of code. You could put your nav or footer in this folder.
- `public/client.js` contains your Javascript. This is client-side Javascript which means it's run in your browser when the page loads
- `public/style.css` is what styles your page.
- `assets` contais images or music that you want in your project

On the back-end,

- your app starts at `server.js`
- add frameworks and packages in `package.json`
- safely store app secrets in `.env` (nobody can see this but you and people you invite)
- `watch.json` help the app track changes to the front-end files, and refresh the preview

## Next Steps
- Try modifying the data in `server.js`. Maybe call it from an external API.
- Break out sections of `index.html` into partials
- Restyle the page by editing the `style.css`

## Friction Log/Known Weirdness

- The app is slow to notice changes to the html & css files without a `watch.json` file
- The lack of Mustache linting makes it look like partials are an error (when they're actually fine!)

## Made by [Glitch](https://glitch.com/)

\ ゜ o ゜)ノ
