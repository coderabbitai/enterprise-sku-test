const unitPriceCents = 125
const quantity = 2
const receiptCurrency = "EUR"

console.log(JSON.stringify({ totalCents: unitPriceCents * quantity, receiptCurrency }))
