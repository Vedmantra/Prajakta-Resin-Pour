# Prajkta Resin World (plain HTML / CSS / JS)

Static version of the React site. There's no build step and nothing to install. Open `index.html` in a browser, or upload the folder to any static host.

## Pages

- `index.html`: Home, the "Follow the pour" story
- `products.html`: all pieces, with category filters (`?c=jewellery` etc.)
- `product.html?slug=resin-keychain`: product page (colour, name preview, add-ons, quantity, bag)
- `courses.html`: masterclasses, comparison, syllabus and the enquiry form (sends to the studio app; `ENQUIRY_API` in `js/data.js`)
- `404.html`: not found

## Files

- `css/global.css`: tokens, header, footer, buttons, bag drawer and toast. Each page also has its own CSS file.
- `js/data.js`: phone number, products, courses and SVG paths. **Edit products and prices here.**
- `js/components.js`: shared SVG art, header, footer, the bag (saved in localStorage) and the toast
- `js/home.js`, `js/products.js`, `js/product.js`, `js/courses.js`: one script per page

Orders go to WhatsApp 7387017361 (`PHONE` in `js/data.js`). Course enquiries go to the studio app (`ENQUIRY_API` in `js/data.js`).
