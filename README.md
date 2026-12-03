# Man Ho Lam · Academic website

Open `index.html` in a browser to see the homepage. The navigation and publication links also work when opened directly from disk.

- `index.html` contains the profile, news, education, five selected publications, honours, service and photographs.
- `publications.html` lists each paper once under Conference / Journal or arXiv. Works within each group are ordered by year.
- The moon switches to dark mode and the sun switches to light mode. The site remembers an override across pages. Switching back to the device’s appearance restores automatic theme changes. `styles.css` defines the layout, `dark.css` supplies the dark palette, and `theme.js` handles the button.
- `script.js` switches between the full bibliography and either publication type. Both pages include their paper lists in the HTML.
- `assets/` contains WebP photographs, paper figures, university logos and the tab icon. Gallery thumbnails link to the full-size photographs.

To add a paper, copy an article into the appropriate publication section in year order and update the initial work count. To feature that paper, copy its entry into the homepage’s selected list.

The directory is ready for GitHub Pages. Publish its contents, including `.nojekyll`, from the root of the Pages repository. Both page addresses are in `sitemap.xml`.

The original layout takes inspiration from [Jon Barron’s academic website](https://jonbarron.info/).
