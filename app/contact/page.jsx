import { PageFrame } from "../components/page-frame";
import { ContactContent } from "../components/contact-content";
import { pageUrl } from "../lib/seo";

export const metadata = {
  title: "Request a Quote",
  description: "Request a quote for remodeling, carpentry, cabinets, decks, siding, windows, and home updates in Lake Butler and nearby North Florida communities.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: pageUrl("/contact"),
    type: "website",
    locale: "en_US",
    siteName: "Ridge Point Remodeling & Carpentry",
    title: "Request a Quote from Ridge Point Remodeling",
    description: "Share a few details about the room, repair, or outdoor space you want to improve.",
    images: [{ url: "/images/contact-quote-og.png", alt: "Ridge Point Remodeling quote request form" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/contact-quote-og.png"] },
};

export default function ContactPage() {
  return <PageFrame><ContactContent /></PageFrame>;
}
