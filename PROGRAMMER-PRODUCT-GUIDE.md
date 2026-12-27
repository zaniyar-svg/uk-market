# UK MARKET — Product Addition Guide

There is intentionally **no Admin Dashboard**. Products are maintained by the programmer in `local.js`, with image files stored inside the `img/` folder.

## Product record template

Add a new object inside the `localProducts` array in `local.js`:

```js
{
  "id": "ukm-unique-0001",
  "en": "Product Name and Size",
  "name": "Product Name and Size",
  "category": "snacks",
  "city": "دهۆک",
  "store": "UK MARKET",
  "brand": "Brand Name",
  "price": 1500,
  "img": "img/products/product-name.webp",
  "country": "",
  "size": "50 g",
  "barcode": ""
}
```

## Supported category values

Use the exact category keys below so the category filters work:

- `snacks`
- `biscuits`
- `cakes`
- `sweets`
- `drinks`, `soda`, `energy`, `water`, `juice` (all appear under Drinks)
- `wafers`
- `tea`
- `fruit`
- `fresh`
- `pantry`

## Rules

1. Every product must have a unique `id`.
2. Put its image in `img/products/` (create the folder if needed) and use the exact relative path in `img`.
3. Use a numeric price in Iraqi dinars (IQD). If the price is unknown, use `null` and confirm it before publishing.
4. Keep the brand in `brand`; the brand filter is generated from the product data.
5. Keep the English product name in `en`; `name` may repeat it for compatibility with the existing catalog.
6. Do not add products that are not confirmed available in the store.
7. Do not paste image URLs from temporary websites; use locally stored, optimized `.webp` or `.jpg` files.
8. After editing, validate the JavaScript and test search, category filter, cart quantity, and WhatsApp checkout.

## Image recommendations

- Product image: square crop, ideally 600 × 600 px.
- Format: WebP preferred; JPG/PNG also supported.
- Keep the product clearly visible, with a clean background and no watermark.

## Validate the catalog before publishing

Run this from the project folder:

```bash
node validate-products.js
```

The validator checks duplicate/missing IDs, names, category keys, price format, and whether each local image file exists. Fix every reported issue before deploying.
