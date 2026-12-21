# LMT Furniture website

Static site (HTML, CSS, vanilla JavaScript). No build tools are required to host it.

- `index.html` home page: categories, featured pieces, series, contract orders, custom work, story, reviews, FAQ, showroom
- `catalogue.html` full catalogue with filters, search, product details and the enquiry list
- `js/products.js` the product list. Edit names, finishes or categories here; add a photo to `img/products/` as `chair-NN.webp` and `chair-NN-sm.webp`
- `build.py` regenerates both HTML pages from shared header/footer (`python3 build.py`)

Orders: visitors add pieces and quantities to an enquiry list, which is sent to +91 87449 43881 on WhatsApp or to lmt.furnituregroups@gmail.com. No payment or server is needed.

## New Designs (sample photos to replace)

The 20 pieces marked "New" (LMT-N01 to LMT-N20) use free Unsplash photos as stand-ins. To replace one:
1. Save your photo as `img/new/new-XX.webp` (large) and `img/new/new-XX-sm.webp` (about 520 px wide), using the same file names listed below, or
2. edit the `img`, `thumb`, `name` and `finish` for that line at the bottom of `js/products.js`, and remove `sample: true` once it is your own photo.

| Ref | Name | File | Photo source |
|---|---|---|---|
| LMT-N01 | Swivel Lounge Chair | new-00.webp | https://unsplash.com/photos/brown-wooden-framed-gray-padded-chair-NLlWwR4d3qU |
| LMT-N02 | Tufted Ivory Accent Chair | new-05.webp | https://unsplash.com/photos/tufted-white-leather-sofa-chair-1P6AnKDw6S8 |
| LMT-N03 | Powder Blue Armchair | new-06.webp | https://unsplash.com/photos/a-blue-chair-and-a-yellow-lamp-in-a-white-room-hE0nmTffKtM |
| LMT-N04 | Grey Wing Dining Chair | new-08.webp | https://unsplash.com/photos/gray-and-white-padded-chair-kvmdsTrGOBM |
| LMT-N05 | Black Moulded Café Chair | new-12.webp | https://unsplash.com/photos/black-chair-with-wooden-legs-ljRiZl00n18 |
| LMT-N06 | Mustard Lounge Armchair | new-13.webp | https://unsplash.com/photos/brown-wooden-framed-yellow-padded-chair-_HqHX3LBN18 |
| LMT-N07 | Natural Wood Bar Stool | new-15.webp | https://unsplash.com/photos/beige-wooden-bar-stool-4kTbAMRAHtQ |
| LMT-N08 | Tan Leather Task Chair | new-16.webp | https://unsplash.com/photos/brown-and-black-rolling-chair-beside-green-plant-Pvse_0mSm6Y |
| LMT-N09 | Blush Button-Back Chair | new-19.webp | https://unsplash.com/photos/white-padded-armchair-with-black-wooden-frame-1JJJIHh7-Mk |
| LMT-N10 | Director's Chair | new-28.webp | https://unsplash.com/photos/a-black-directors-chair-on-a-white-background-lmpwNdCEIVI |
| LMT-N11 | White Mesh Ergonomic | new-29.webp | https://unsplash.com/photos/an-office-chair-sitting-on-top-of-a-wooden-desk-TIOGOV5ZQzA |
| LMT-N12 | Yellow Mesh Task Chair | new-33.webp | https://unsplash.com/photos/modern-office-chair-with-yellow-seat-and-mesh-back-144LTaRYmo8 |
| LMT-N13 | Black Swivel Lounge | new-35.webp | https://unsplash.com/photos/modern-armchair-and-plant-by-a-large-window-4pWMzaiw4ek |
| LMT-N14 | Heritage Brown Armchair | new-38.webp | https://unsplash.com/photos/brown-leather-armchair-beside-pink-roses-nZnVdtlJvbw |
| LMT-N15 | Mustard Wing-Back | new-41.webp | https://unsplash.com/photos/a-yellow-chair-with-a-pillow-on-top-of-it-HUnrPHgMHsA |
| LMT-N16 | Cantilever Relax Chair | new-45.webp | https://unsplash.com/photos/black-padded-brown-wooden-armchair-phXwnWWz-BM |
| LMT-N17 | Red Café Armchair | new-47.webp | https://unsplash.com/photos/red-and-black-chair-beside-green-wall-kyB2m75M6-M |
| LMT-N18 | Black Bar Stool | new-04.webp | https://unsplash.com/photos/black-chair-on-white-snow-3neSwyntbQ8 |
| LMT-N19 | Round Snug Chair | new-17.webp | https://unsplash.com/photos/a-round-upholstered-armchair-with-pillows-bdRQqJWoAug |
| LMT-N20 | Grey Club Armchair | new-46.webp | https://unsplash.com/photos/a-gray-armchair-with-a-cream-blanket-draped-over-it-Onyw32UMHKg |

Contact links: phone tel:+918744943881, WhatsApp wa.me/918744943881, email lmt.furnituregroups@gmail.com.

Social links (audit, 20 Dec 2026): the handles in the old site's code did not check out. facebook.com/lmtfurniture opens an unrelated "Kitchen Set" business page, and instagram.com/lmtfurniture and linkedin.com/company/lmtfurniture could not be confirmed. They have been removed. The Facebook buttons now open "Share on Facebook" for this website. To link your real pages, set FB_PAGE, IG and LI at the top of build.py and run `python3 build.py`.


## Background interior photos (img/bg/)

Free-to-use photos from Unsplash (Unsplash License), used as section backgrounds and in "Spaces we furnish". Replace with photos of real LMT installations when available (keep the same file names).

| File | Photo | Source |
|---|---|---|
| office.webp | photo of dining table and chairs inside room | https://unsplash.com/photos/photo-of-dining-table-and-chairs-inside-room-eHD8Y1Znfpk |
| lounge.webp | black floor lamp on living room sofa | https://unsplash.com/photos/black-floor-lamp-on-living-room-sofa-FV3GConVSss |
| workspace.webp | modern lounge interior with plants and chairs | https://unsplash.com/photos/modern-lounge-interior-with-plants-and-chairs-p_kICQCOM4s |
| workstations.webp | empty black rolling chairs at cubicles | https://unsplash.com/photos/empty-black-rolling-chairs-at-cubicles-2zZp12ChxhU |
| cafe.webp | black wooden table and chairs | https://unsplash.com/photos/black-wooden-table-and-chairs-PYqzYhTNjho |
| reception.webp | brown wooden table near green plant | https://unsplash.com/photos/brown-wooden-table-near-green-plant-cLmOptqvuFQ |

## "Trusted by" client strip

The "Trusted since 2010" band is a scrolling marquee. It currently shows verified facts only (5000+ clients, 5.0 Google rating, 15+ years, 500+ variants, sectors served). When `CLIENTS` is filled, the same marquee shows the logos instead (greyscale, colour on hover). No company names or logos are shown because LMT's client list has not been supplied. To show client names or logos, add them to `CLIENTS` in build.py, e.g. `CLIENTS = [("Company name", "img/clients/company.svg")]`, put logo files in img/clients/, and run `python3 build.py`. Only list companies LMT has actually supplied and has permission to name.

## Founder and CEO portraits

img/site/founder.webp and img/site/ceo.webp were retouched (studio background for both; formal suit added to the CEO photo; boutonniere removed from the founder photo). The unedited originals are kept in img/site/originals/. Please get approval from both people before publishing.

## Catalogue photo backgrounds

43 of the 46 workshop photos now show the same chair on a clean studio backdrop (six alternating tones: ivory, sage, blush stone, greige, sand, mist). Only the background was replaced; the chair pixels are copied unchanged from the original photo. The untouched originals are in `img/products/originals/`.
Chairs 31, 32 and 33 keep their original photo, because other furniture stands touching them and a cut-out would clip the chair. Re-shoot these against a plain wall to give them the same look.

## Client logos ("Trusted by" strip)

The home page shows a "Gurugram corporate corridor" panel (business districts served) and a "Trusted since 2010" strip. No company names or logos are shown, because each one has to be a confirmed client.
To show real clients, add them to `CLIENTS` in `build.py`, e.g. `CLIENTS = [("Company name", "img/clients/company.svg")]`, put the logo file in `img/clients/`, and run `python3 build.py`. Only list companies LMT has actually supplied and has permission to name.

## Publish on GitHub Pages

1. Create a new repository on GitHub (e.g. `lmt-furniture-site`).
2. Upload everything inside this folder (including the hidden `.nojekyll` file) to the root of the repository, either with "Add file → Upload files" or:
   ```
   git init && git add . && git commit -m "LMT Furniture website"
   git branch -M main
   git remote add origin https://github.com/<user>/lmt-furniture-site.git
   git push -u origin main
   ```
3. In the repository, open Settings → Pages → "Deploy from a branch", choose `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://<user>.github.io/lmt-furniture-site/`. All links are relative, so it works from that sub-path. `404.html` is used automatically for unknown addresses.
5. For a custom domain such as `www.lmtfurniture.in`, enter it under Settings → Pages → Custom domain, and add a CNAME record at your domain provider pointing to `<user>.github.io`.
6. After publishing, update `SITE` in `build.py` to the final address (used by the "Share on Facebook" link) and run `python3 build.py` again.

`build.py`, `README.md` are only source/notes; they are harmless on GitHub Pages.
