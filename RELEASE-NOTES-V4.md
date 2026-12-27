# UK MARKET — Mobile & Reliability Update (v4)

This release keeps the existing storefront and product catalog. No Admin Dashboard has been added.

## Changes
- Improved service-worker caching for same-origin site files and product images after first visit.
- Added a network-first navigation fallback so the cached storefront can open offline after it has been visited.
- Added safe parsing and validation for saved cart and reorder data so malformed browser storage does not break startup.
- Corrected WhatsApp order lines for products without a listed price: they now say “Ask for price” rather than incorrectly showing 0 IQD.
- Added basic phone-number validation before opening WhatsApp.
- Preserved the four-language selector, existing product data, images, and programmer-managed product workflow.

## Validation performed
- `node --check app.js`
- `node --check i18n.js`
- `node --check sw.js`
- `node validate-products.js` — 232 product records passed.

A full browser/device checkout test and live deployment verification have not been performed.
