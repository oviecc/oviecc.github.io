# ovie.cc

Personal website, published to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```
site/                  everything published at ovie.cc
  index.html           the website
  assets/css/style.css styles (screen and print/CV layout)
  assets/js/main.js    email, private phone link, print title
  assets/js/cv.js      CV-only content (work history, competencies)
  robots.txt           keeps crawlers off cv.js and cv.pdf
  CNAME                custom domain
scripts/build-cv.sh    builds site/cv.pdf from the print layout
```

- **Website text:** edit `site/index.html`.
- **CV text:** edit `site/assets/js/cv.js`. The "Download CV" PDF is rebuilt automatically on push.
- **Preview the PDF locally:** `./scripts/build-cv.sh`, then open `site/cv.pdf`.
- **CV with phone number:** open `https://ovie.cc/#phone=+234…` and print (Ctrl+P).
