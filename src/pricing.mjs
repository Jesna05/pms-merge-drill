
export function quote(rules, nights) {
  const nightlyRate = rules.baseRateCents
  const discountPercent = rules.loyaltyDiscountPercent ?? 0

  const nightlyDiscount = Math.round(
    (nightlyRate * discountPercent) / 100
  )

  const taxableNightlyRate = nightlyRate - nightlyDiscount

  const nightlyTax = Math.ceil(
    (taxableNightlyRate * rules.taxPercent) / 100
  )

  return (taxableNightlyRate + nightlyTax) * nights
}
