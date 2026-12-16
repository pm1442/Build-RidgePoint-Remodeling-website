import Link from "next/link";
import { PageFrame } from "../../components/page-frame";
import { getService, site } from "../../lib/site-data";
import { defaultOpenGraphImage, pageUrl } from "../../lib/seo";

const path = "/areas-we-serve/gainesville";
const title = "Gainesville, FL Remodeling Contractor | Kitchens, Baths & Carpentry | Ridge Point";
const description = "Licensed Florida remodeling contractor (#CRC1335692) serving Gainesville and Alachua County homeowners with kitchen and bath renovations, custom cabinetry, decks, siding, and finish carpentry.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: pageUrl(path), type: "website", images: defaultOpenGraphImage },
  twitter: { card: "summary_large_image", title, description, images: ["/images/ridgepoint-social-share.jpg"] },
};

const localFaqs = [
  { question: "Do you take on remodeling projects in Gainesville, FL if your shop is in Lake Butler?", answer: "Yes. Ridge Point is based in Lake Butler and serves Gainesville and nearby North Florida communities. Jason can confirm availability based on your address, project scope, and schedule." },
  { question: "How do permits and licensed trades work for projects in Gainesville and Alachua County?", answer: "Ridge Point Structures LLC is licensed and insured in Florida (License #CRC1335692). Before work starts, Jason reviews the scope with you, identifies which permits or licensed specialty trades are needed for your property, and helps guide you on what permits to pull through the City of Gainesville or Alachua County." },
  { question: "What types of Gainesville homes and remodeling projects do you work on?", answer: "Ridge Point discusses updates to existing homes, including kitchens, bathrooms, cabinets, trim, decks, flooring, siding, and windows. The scope depends on the home's condition and your goals; historic properties may have additional review requirements." },
  { question: "How do estimates and on-site walkthroughs work for Gainesville homeowners?", answer: "Start by telling Jason about the property, the work you have in mind, and your location. Photos and rough measurements can help; Jason will discuss the next step and whether an on-site walkthrough is appropriate for your project." },
  { question: "Do I need all my materials and plans picked out before reaching out?", answer: "No. You can start with a description of what you want to improve, along with any photos or ideas you have. Jason can discuss materials and the scope as the plan takes shape." },
];

const localServices = [
  ["kitchen-remodeling", "Update a worn kitchen with practical storage, cabinetry, and finish details suited to your home."],
  ["bathroom-remodeling", "Plan a bathroom update around showers, vanities, and the condition beneath existing finishes."],
  ["cabinet-sales-installation", "Choose cabinets for a kitchen, bath, or other storage space and have them professionally installed."],
  ["custom-carpentry", "Bring rooms together with trim, beadboard, built-ins, and finish carpentry."],
  ["deck-building", "Create a useful outdoor space with decking, stairs, railings, or a covered porch."],
  ["flooring-siding-windows", "Discuss worn floors, replacement windows, siding, and the transitions around them."],
];

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: "Remodeling and carpentry in Gainesville, Florida", url: pageUrl(path), provider: { "@id": `${site.url}/#business` }, areaServed: [{ "@type": "City", name: "Gainesville", containedInPlace: { "@type": "State", name: "Florida" } }, { "@type": "AdministrativeArea", name: "Alachua County, Florida" }] },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: pageUrl("/") }, { "@type": "ListItem", position: 2, name: "Service Area", item: pageUrl("/areas-we-serve") }, { "@type": "ListItem", position: 3, name: "Gainesville, FL", item: pageUrl(path) }] },
    { "@type": "FAQPage", mainEntity: localFaqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  ],
};

export default function GainesvillePage() {
  return <PageFrame>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
    <main className="shell gainesville-page">
      <nav className="kitchen-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/areas-we-serve">Service Area</Link><span aria-hidden="true"> / </span><span>Gainesville, FL</span></nav>
      <header className="gainesville-hero">
        <p className="eyebrow">Gainesville &amp; Alachua County, FL</p>
        <h1>Gainesville Remodeling Contractor for Kitchens, Baths &amp; Custom Carpentry</h1>
        <p>Ridge Point Remodeling &amp; Carpentry is based north of Gainesville in Lake Butler and serves Gainesville and Alachua County homeowners. Jason leads remodeling, cabinet installation, carpentry, and exterior updates, with Florida license #CRC1335692. Drive times vary by address and traffic.</p>
        <div className="service-hero-actions"><Link className="button" href="/contact">Request a Free Estimate</Link><Link className="button button-outline" href="/projects">View Recent Projects</Link></div>
      </header>
      <section className="gainesville-section">
        <p className="eyebrow">Local homes, practical planning</p><h2>Built for Gainesville Homes &amp; North Florida Weather</h2>
        <div className="gainesville-cards">
          <article><h3>Mid-century ranches to historic districts</h3><p>Older ranch and mid-century homes in northwest and east Gainesville can benefit from a more open kitchen, new cabinetry, or a bathroom that works better. Newer homes near the west side and I-75 may call for a different scope. For designated historic properties, check preservation requirements before changing exterior features, including in the Duckpond and Pleasant Street districts.</p></article>
          <article><h3>Moisture, humidity, and subfloor protection</h3><p>Gainesville receives about 48 inches of precipitation in a typical year, with a humid rainy season. Jason can inspect accessible subfloors, framing, and exterior sheathing for moisture or rot as the work requires, before new flooring, tile, siding, windows, or decking go in.</p></article>
          <article><h3>Permits and utility coordination</h3><p>Ridge Point Structures LLC is licensed and insured in Florida, license #CRC1335692. Jason can discuss which permits and licensed trades are needed and help guide homeowners on what to pull through the City of Gainesville or Alachua County, as applicable to your property and project. He can also coordinate with appropriate licensed trades and utilities, including GRU where applicable.</p></article>
        </div>
      </section>
      <section className="gainesville-section"><p className="eyebrow">How we can help</p><h2>Remodeling Services for Gainesville Homes</h2><div className="gainesville-cards">{localServices.map(([slug, copy]) => <Link className="gainesville-service-card" href={`/services/${slug}`} key={slug}><h3>{getService(slug).name}</h3><p>{copy}</p><span>Explore service →</span></Link>)}</div></section>
      <section className="gainesville-section gainesville-faq"><p className="eyebrow">Local questions</p><h2>Gainesville Homeowner FAQs</h2>{localFaqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
      <section className="gainesville-section kitchen-next-step"><p className="eyebrow">A practical next step</p><h2>Let’s talk about your Gainesville project.</h2><p>Tell Jason what you have in mind and where your home is located.</p><div className="service-hero-actions"><Link className="button" href="/contact">Request a Free Estimate</Link><a className="button button-outline" href={`tel:${site.phone}`}>Call {site.phoneDisplay}</a></div></section>
    </main>
  </PageFrame>;
}
