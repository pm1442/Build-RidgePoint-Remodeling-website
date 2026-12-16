import Link from "next/link";
import Image from "next/image";
import { getService, site } from "../lib/site-data";
import { FaqSchema } from "./faq-schema";
import projects from "../../content/projects.json";

const projectSpotlightIds = {
  "bathroom-remodeling": "subfloor-repair-mufwafgz",
  "cabinet-sales-installation": "stunning-makeover-mufvr4ub",
  "custom-carpentry": "2023-ceiling-repair-mufts5tq",
  "deck-building": "outdoor-and-exterior-updates",
  "flooring-siding-windows": "subfloor-repair-mufwafgz",
};

const relatedServices = {
  "bathroom-remodeling": <>Explore <Link href="/services/cabinet-sales-installation">cabinet sales and installation</Link> for vanities and bathroom storage, and <Link href="/services/custom-carpentry">custom carpentry</Link> for trim and finish details.</>,
  "cabinet-sales-installation": <>New cabinets can be part of a <Link href="/services/kitchen-remodeling">kitchen remodel</Link> or <Link href="/services/bathroom-remodeling">bathroom remodel</Link>; <Link href="/services/custom-carpentry">custom carpentry</Link> can tie in trim and built-in storage.</>,
  "custom-carpentry": <>Coordinate built-ins and mudroom storage with <Link href="/services/cabinet-sales-installation">cabinet sales and installation</Link>, or add crown molding, cased openings, and interior barn doors to a <Link href="/services/kitchen-remodeling">kitchen remodel</Link>.</>,
  "deck-building": <>Plan the connection to your home with <Link href="/services/flooring-siding-windows">siding and door transitions</Link> and <Link href="/services/custom-carpentry">carpentry</Link> for porch posts, ceilings, and exterior trim.</>,
  "flooring-siding-windows": <>Finish interior baseboards, shoe molding, and window casing with <Link href="/services/custom-carpentry">custom carpentry</Link>, or coordinate siding and back-door transitions with a <Link href="/services/deck-building">deck project</Link>.</>,
};

export function ServiceDetailPage({ slug, showcase, heroImage, faqHeading, faqIntro, faqCtaLabel, centeredScope = false, hideIntro = false }) {
  const service = getService(slug);
  const pageFaqs = service.serviceFaqs;
  const project = projects.find((item) => item.id === projectSpotlightIds[slug]);
  const quoteHref = `/contact?project=${encodeURIComponent(slug)}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    provider: { "@id": `${site.url}/#business` },
    areaServed: site.cities.map((name) => ({ "@type": "City", name })),
    url: `${site.url}/services/${service.slug}`,
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <FaqSchema faqs={pageFaqs} />
    <div className="shell service-breadcrumb"><nav className="kitchen-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/services">Services</Link><span aria-hidden="true"> / </span><span>{service.name}</span></nav></div>
    <section className={`page-hero shell service-hero${heroImage ? " service-hero-with-image" : ""}`}><div className="service-hero-copy"><p className="eyebrow">Lake Butler and nearby North Florida communities</p><h1>{service.name}</h1><p>{service.summary}</p><div className="service-hero-actions"><Link className="button" href={quoteHref}>Request a Free Estimate</Link><Link className="button button-outline" href="/projects#projects-top">View Our Projects</Link><Link className="text-link" href="/areas-we-serve">Check the service area</Link></div></div>{heroImage && <figure className="service-hero-media"><Image src={heroImage.src} alt={heroImage.alt} width={1024} height={576} sizes="(max-width: 820px) 100vw, 52vw" preload /></figure>}</section>
    {!hideIntro && <section className="section shell intro-grid"><div><p className="eyebrow">Start with what matters</p><h2>Is this the right next step for your home?</h2></div><div className="intro-copy"><p>{service.pageIntro}</p><p>Jason starts by listening to what you want to improve, then helps you talk through a practical path forward. You do not need every answer before reaching out.</p></div></section>}
    {showcase && <section className="section service-showcase"><div className="shell service-showcase-grid"><div><p className="eyebrow">{showcase.eyebrow}</p><h2>{showcase.title}</h2><p>{showcase.description}</p></div><figure><Image src={showcase.image} alt={showcase.alt} width={1024} height={576} sizes="(max-width: 820px) 100vw, 62vw" /><figcaption>{showcase.caption}</figcaption></figure></div></section>}
    <section className={`section shell detail-grid${centeredScope ? " detail-grid-centered scope-reveal" : ""}`}><div><p className="eyebrow">What we handle</p><h2>{service.scopeHeading || "What your project can include"}</h2><p>{service.scopeDescription || "Every scope is shaped around the home, the materials, and the outcome you are after. Ridge Point will confirm the details during the estimate process."}</p></div>{service.scopeItems ? <div className="scope-item-list">{service.scopeItems.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div> : <ul className="detail-list">{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}</section>
    <section className="section section-soft"><div className="shell faq-grid service-planning-section"><div><p className="eyebrow">What we check first</p><h2>{service.planningHeading || `Think through your ${service.name.toLowerCase()} project.`}</h2><p>{service.pageIntro}</p>{relatedServices[slug] && <p>{relatedServices[slug]}</p>}<Link className="button planning-cta" href={quoteHref}>Talk through your project</Link></div><div className="planning-list">{service.planningPoints.map((point) => <article key={point.title}><h3>{point.title}</h3><p>{point.text}</p></article>)}</div></div></section>
    {project && <section className="section shell service-project-spotlight"><div><p className="eyebrow">A local project</p><h2>{project.title}</h2><p>{project.description}</p><Link className="text-link" href="/projects#projects-top">See this project in our gallery</Link></div><figure><Image src={project.images[0].src} alt={project.images[0].alt} width={900} height={600} sizes="(max-width: 820px) 100vw, 50vw" /></figure></section>}
    <section className="shell service-trust-note"><p>Jason leads the work directly. Ridge Point Remodeling &amp; Carpentry is licensed and insured in Florida (#{"CRC1335692"}) and serves Lake Butler and nearby North Florida homes within roughly a 60-minute drive.</p></section>
    <section className="section shell faq-grid"><div><p className="eyebrow">Frequently asked questions</p><h2>{faqHeading || "Answers before you commit to a project."}</h2>{faqIntro && <p>{faqIntro}</p>}{faqCtaLabel && <Link className="button faq-cta" href={quoteHref}>{faqCtaLabel}</Link>}</div><div>{pageFaqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></section>
    <section className="shell service-closing"><div className="kitchen-next-step"><p className="eyebrow">A practical next step</p><h2>Let’s talk about your {service.name.toLowerCase()} project.</h2><div className="service-hero-actions"><Link className="button" href={quoteHref}>Request a Free Estimate</Link><a className="button button-outline" href={`tel:${site.phone}`}>Call {site.phoneDisplay}</a></div></div></section>
  </>;
}
