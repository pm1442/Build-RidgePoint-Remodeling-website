import "./globals.css";
import { canonicalOrigin, pageUrl } from "./lib/seo";

export const metadata = {
  metadataBase: new URL(canonicalOrigin),
  title: {
    default: "Ridge Point Remodeling & Carpentry | Lake Butler, FL",
    template: "%s | Ridge Point Remodeling & Carpentry",
  },
  description:
    "Kitchen, bath, cabinetry, carpentry, deck, siding, window, and flooring work for homeowners in Lake Butler and nearby North Florida communities.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    url: pageUrl("/"),
    type: "website",
    locale: "en_US",
    siteName: "Ridge Point Remodeling & Carpentry",
    images: [{ url: "/images/ridgepoint-social-share.jpg", width: 1200, height: 630, alt: "Covered porch and exterior renovation by Ridge Point Remodeling & Carpentry" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/ridgepoint-social-share.jpg"] },
};

export const viewport = {
  themeColor: "#802931",
  colorScheme: "light dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
