# Zhichen Gu

[Academic homepage](https://keith0421.github.io/) · [中文主页](https://keith0421.github.io/zh/) · [CV](https://keith0421.github.io/Zhichen-Gu-CV.pdf)

GitHub Pages serves the root of `main`. The site uses static HTML, a shared stylesheet and plain JavaScript. There are no package installs or build steps for deployment. All fonts, diagrams and data load from this repository.

## Editing the profile

- Update the English content in `index.html` and its Chinese counterpart in `zh/index.html`. Keep the profile metadata in each head consistent with the visible text.
- For a publication, update both pages and `publications.bib`. Each paper contains its own BibTeX block for copying.
- Replace `Zhichen-Gu-CV.pdf` with a public version of the CV to preserve existing links.
- For a local preview, run `python3 -m http.server 8000` from the repository root.

## Two spirals

The interactive figure uses the same 1,200 synthetic points in both views. Colors indicate the computed assignments. Marker sizes and opacity are for legibility. Lines in the spectral view show the symmetrized ten-nearest-neighbor graph. The results depend on the geometry, graph and clustering parameters. This teaching example is separate from the results in the two publications.

Run `python3 example/spirals.py` to regenerate `assets/spirals.js` with NumPy and SciPy. The published data were computed with NumPy 2.3.5 and SciPy 1.17.0. Differences in numerical libraries may change ties or clustering initialization.

The locally hosted Fraunces and DM Sans web fonts are subset under the SIL Open Font License. Copyright notices and licenses are in [assets/type](assets/type).
