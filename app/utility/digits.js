const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/**
 * تبدیل ارقام فارسی/عربی که کاربر با کیبورد موبایل تایپ می‌کند
 * به ارقام انگلیسی، تا اعتبارسنجی و ارسال به API درست انجام شود.
 */
export function toEnglishDigits(value) {
  return value.replace(/[۰-۹٠-٩]/g, (char) => {
    const persianIndex = PERSIAN_DIGITS.indexOf(char);
    if (persianIndex !== -1) return String(persianIndex);
    const arabicIndex = ARABIC_DIGITS.indexOf(char);
    if (arabicIndex !== -1) return String(arabicIndex);
    return char;
  });
}
