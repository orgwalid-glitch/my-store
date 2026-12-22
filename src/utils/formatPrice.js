export function formatPrice(value, lang) {
  const locale = lang === "ar" ? "ar-AE" : "en-US";

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
  }).format(value);
}
