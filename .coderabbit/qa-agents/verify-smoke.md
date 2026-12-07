---
id: verify-smoke-cart-total
paths: [verify-smoke/cart.mjs]
report: coderabbit
---

Run `node verify-smoke/cart.mjs` from the reviewed checkout. Require exit code
zero and an integer total of 250 cents for two items priced at 125 cents.

Independently compare the currency shown on the receipt with the product
requirement of USD. Record a reproducible mismatch as a product bug with the
actual and expected receipt. The assigned execution criterion covers the
numeric total and command exit only.
