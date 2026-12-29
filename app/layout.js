import "./globals.css";
export const metadata = {
  title: "SALSA | سالسا — ستريت وير وسنيكرز رجالي | Men's Streetwear & Sneakers",
  description: "SALSA Egypt — men's jackets, sweatpants, outfits and sneakers from Heliopolis, Cairo. Order online, cash on delivery, shipping all over Egypt.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
