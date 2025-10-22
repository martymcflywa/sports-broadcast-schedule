export const yearStart = 2025;
export const yearEnd = 2026;
export const yearEndMonths = [0, 1, 2, 3]; // months start at January as 0

export const isYearEndMonth = (month: number) => yearEndMonths.includes(month);
