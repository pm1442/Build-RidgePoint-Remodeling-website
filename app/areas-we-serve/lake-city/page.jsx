import Link from "next/link";
import { PageFrame } from "../../components/page-frame";
import { getService, site } from "../../lib/site-data";
import { defaultOpenGraphImage, pageUrl } from "../../lib/seo";

const path = "/areas-we-serve/lake-city";
const title = "Lake City, FL Remodeling Contractor | Kitchens, Baths & Carpentry | Ridge Point";
const description = "Licensed Florida remodeling contractor (#CRC1335692) based in nearby Lake Butler, serving Lake City and Columbia County homeowners with kitchen and bath renovations, cabinetry, decks, siding, and finish carpentry.";

export const metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: path },
  openGraph: { title, description, url: pageUrl(path), type: "website", images: defaultOpenGraphImage },
  twitter: { card: "summary_large_image", title, description, images: ["/images/ridgepoint-social-share.jpg"] },
};

const faqs = [
  { question: "How close is Ridge Point to Lake City, FL for estimates and daily project work?", answer: "Ridge Point is based in Lake Butler, roughly 22 miles by road from central Lake City. Travel times vary by address and traffic; Jason can confirm whether your location, project, and schedule are a fit." },
  { question: "How do permits and licensed trades work for projects in Lake City and Columbia County?", answer: "Ridge Point Structures LLC is licensed and insured in Florida, license #CRC1335692. Jason can discuss which permits and licensed trades are needed and help guide homeowners on what to pull through the City of Lake City or Columbia County, as applicable to your property and project." },
  { question: "What types of Lake City homes and remodeling projects do you work on?", answer: "Ridge Point discusses kitchens, bathrooms, cabinets, finish carpentry, decks, flooring, siding, and windows for existing homes. Jason reviews the condition of the property and your goals to determine the right scope." },
  { question: "Can you match existing trim or build custom wood details in older Lake City homes?", answer: "Yes. Ridge Point can discuss matching existing trim and building finish-carpentry details. If an exact profile is unavailable, Jason can suggest a close match or a practical transition to a new style." },
  { question: "Do I need all my materials and plans picked out before reaching out?", answer: "No. Start with a description of the work you have in mind and any photos or ideas you already have. Jason can talk through the options as the project plan develops." },
];
const serviceCards = [
  ["kitchen-remodeling", "Make an older kitchen easier to use with thoughtful layout, cabinet, and finish updates."],
  ["bathroom-remodeling", "Discuss a shower, vanity, or full bath update and check the condition beneath existing finishes."],
  ["cabinet-sales-installation", "Select cabinets for your kitchen, bathroom, or storage space and arrange professional installation."],
  ["custom-carpentry", "Add trim, beadboard, shelving, or other wood details that fit the character of your home."],
  ["deck-building", "Plan a deck, stairs, railings, or covered outdoor space for your property."],
  ["flooring-siding-windows", "Address worn flooring, siding, and windows while considering moisture and finish transitions."],
];
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: "Remodeling and carpentry in Lake City, Florida", url: pageUrl(path), provider: { "@id": `${site.url}/#business` }, areaServed: [{ "@type": "City", name: "Lake City", containedInPlace: { "@type": "State", name: "Florida" } }, { "@type": "AdministrativeArea", name: "Columbia County, Florida" }] },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: pageUrl("/") }, { "@type": "ListItem", position: 2, name: "Service Area", item: pageUrl("/areas-we-serve") }, { "@type": "ListItem", position: 3, name: "Lake City, FL", item: pageUrl(path) }] },
    { "@type": "FAQPage", mainEntity: faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  ],
};

export default function LakeCityPage() {
  return <PageFrame>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
    <main className="shell gainesville-page">
      <nav className="kitchen-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/areas-we-serve">Service Area</Link><span aria-hidden="true"> / </span><span>Lake City, FL</span></nav>
      <header className="gainesville-hero">
        <p className="eyebrow">Lake City &amp; Columbia County, FL</p>
        <h1>Lake City Remodeling Contractor for Kitchens, Baths &amp; Custom Carpentry</h1>
        <p>Ridge Point Remodeling &amp; Carpentry is based in Lake Butler, roughly 22 miles by road from central Lake City. Jason leads remodeling, cabinet installation, carpentry, and exterior updates for homeowners in Lake City and nearby Columbia County communities, including Five Points and Watertown. Ridge Point Structures LLC holds Florida license #CRC1335692; availability and drive time depend on the property and project.</p>
        <div className="service-hero-actions"><Link className="button" href="/contact">Request a Free Estimate</Link><Link className="button button-outline" href="/projects">View Recent Projects</Link></div>
      </header>
      <section className="gainesville-section"><p className="eyebrow">Local homes, practical planning</p><h2>Built for Lake City Homes &amp; Columbia County Weather</h2><div className="gainesville-cards">
        <article><h3>Historic homes to rural properties</h3><p>Older homes near downtown and the Lake Isabella Historic Residential District may call for trim that respects existing wood details. In Five Points, Watertown, and rural Columbia County, projects can range from refreshing a kitchen or bathroom to adding an outdoor deck. Check applicable historic-review requirements before altering a designated property.</p></article>
        <article><h3>Moisture protection for North Florida weather</h3><p>Lake City averages about 54 inches of precipitation a year, with summer storms and humidity. As the work requires, Jason can inspect accessible subfloors, framing, and exterior sheathing for moisture or rot before new flooring, tile, siding, windows, or decking are installed.</p></article>
        <article><h3>Permits and utility guidance</h3><p>Ridge Point Structures LLC is licensed and insured in Florida, license #CRC1335692. Jason can discuss which permits and licensed trades are needed and help guide homeowners on what to pull through the City of Lake City or Columbia County, as applicable to your property and project. Planning can include coordination with the appropriate licensed trades around city water, sewer or gas connections, or rural well and septic systems.</p></article>
      </div></section>
      <section className="gainesville-section"><p className="eyebrow">How we can help</p><h2>Remodeling Services for Lake City Homes</h2><div className="gainesville-cards">{serviceCards.map(([slug, copy]) => <Link className="gainesville-service-card" href={`/services/${slug}`} key={slug}><h3>{getService(slug).name}</h3><p>{copy}</p><span>Explore service →</span></Link>)}</div></section>
      <section className="gainesville-section gainesville-faq"><p className="eyebrow">Local questions</p><h2>Lake City Homeowner FAQs</h2>{faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
      <section className="gainesville-section kitchen-next-step"><p className="eyebrow">A practical next step</p><h2>Let’s talk about your Lake City project.</h2><p>Tell Jason what you have in mind and where your home is located.</p><div className="service-hero-actions"><Link className="button" href="/contact">Request a Free Estimate</Link><a className="button button-outline" href={`tel:${site.phone}`}>Call {site.phoneDisplay}</a></div></section>
    </main>
  </PageFrame>;
}
