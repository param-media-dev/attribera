export const fmtNumber = (n: number) => Math.round(n).toLocaleString('en-IN')

export const fmtRupee = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`

/** n is value*10 so animation can carry one decimal place, e.g. 142 -> ₹14.2L */
export const fmtLakh = (n: number) => `₹${(n / 10).toFixed(1)}L`

/** n is value*10 so animation can carry one decimal place, e.g. 90 -> 9.0× */
export const fmtMultiplier = (n: number) => `${(n / 10).toFixed(1)}×`
