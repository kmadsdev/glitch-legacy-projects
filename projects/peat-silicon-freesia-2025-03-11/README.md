Handlebars Starter App
=================

[Handlebars](https://handlebarsjs.com/) is a templating language that makes it easy to insert dynamic data into a page. You can use this with Express to insert info into your page. 

## File Structure

On the front-end,

- `views/layouts/main.hbs` is the markup shared across every page. This is where you could import a shared footer, or your `<head>`
- `views/home.hbs` is the page markup. You'll see places where data is inserted using the Handlebars `{{data}}` syntax.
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



## Made by [Glitch](https://glitch.com/)

\ ゜ o ゜)ノ