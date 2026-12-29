export function formatINR(amount) {
  const num = Number(amount) || 0
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num)
}

export function getDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

export function getMonthlyEMI(price, months = 12) {
  return Math.round((Number(price) || 0) / months)
}

export function getBulkUnitPrice(product, quantity) {
  if (!product?.bulkTiers?.length) return product?.price || 0
  const qty = Math.max(quantity, product.moq || 1)
  const matched = product.bulkTiers.find(
    (tier) => qty >= tier.minQty && qty <= tier.maxQty
  )
  if (matched) return matched.unitPrice
  const sorted = [...product.bulkTiers].sort((a, b) => a.minQty - b.minQty)
  if (qty > sorted[sorted.length - 1].maxQty) return sorted[sorted.length - 1].unitPrice
  return sorted[0].unitPrice
}

export function buildSkuCode(product, colorName, size) {
  const base = (product?.id || 'SKU').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(-6)
  const c = colorName ? `-${colorName.replace(/\s+/g, '').slice(0, 3).toUpperCase()}` : ''
  const s = size ? `-${size.replace(/\s+/g, '').toUpperCase()}` : ''
  return `${base}${c}${s}`
}
