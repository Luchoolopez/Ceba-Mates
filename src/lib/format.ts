const currency = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

export const formatPrice = (value: number) => currency.format(value)

export const installment = (value: number, parts = 3) =>
  currency.format(Math.round(value / parts))
