import { PageFrame } from "../../components/page-frame";
import Image from "next/image";
import Link from "next/link";
import { getService, site } from "../../lib/site-data";
import { pageUrl } from "../../lib/seo";
export const metadata = { title: "Kitchen Remodeling in Lake Butler, FL", description: "Practical kitchen remodeling, cabinet installation, trim, and finish carpentry for homeowners in Lake Butler and nearby North Florida communities.", alternates: { canonical: "/services/kitchen-remodeling" }, openGraph: { url: pageUrl("/services/kitchen-remodeling"), title: "Kitchen Remodeling in Lake Butler, FL", description: "Practical kitchen remodeling, cabinet installation, trim, and finish carpentry for North Florida homeowners.", images: [{ url: "/images/kitchen-remodel-before-after.png", alt: "Before and after kitchen remodel" }] }, twitter: { card: "summary_large_image", images: ["/images/kitchen-remodel-before-after.png"] } };
export default function KitchenRemodelingPage() {
  const service = getService("kitchen-remodeling");
  const schema = { "@context": "https://schema.org", "@type": "Service", name: service.name, description: service.summary, provider: { "@id": `${site.url}/#business` }, areaServed: site.cities.map((name) => ({ "@type": "City", name })), url: `${site.url}/services/${service.slug}/` };

  return (
    <PageFrame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="kitchen-page shell">
        <nav className="kitchen-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/services">Services</Link><span aria-hidden="true"> / </span><span>Kitchen remodeling</span></nav>
        <header className="kitchen-intro">
          <p className="eyebrow">Lake Butler and nearby North Florida</p>
          <h1>Kitchen remodeling that works for your home.</h1>
          <p>From worn cabinets and countertops to a layout that no longer works, Ridge Point helps homeowners talk through a practical plan for a kitchen they enjoy using.</p>
          <div className="kitchen-actions"><Link className="button" href="/contact">Request a free estimate</Link><a className="button button-outline" href={`tel:${site.phone}`}>Call Jason {site.phoneDisplay}</a></div>
        </header>
        <figure className="kitchen-feature-image"><Image src="/images/kitchen-remodel-before-after.png" alt="Before and after kitchen remodel showing an older wood-cabinet kitchen transformed into a bright white kitchen with an island" width={1024} height={576} sizes="(max-width: 820px) 100vw, 850px" preload /><figcaption>A look at a kitchen before and after remodeling.</figcaption></figure>
        <div className="kitchen-article">
          <section><h2>Start with what is not working</h2><p>A kitchen remodel can begin with the parts of the room that make everyday life harder: limited storage, worn finishes, or a layout that feels cramped. You do not have to have every detail figured out before you call Jason.</p><p>Some projects call for a focused update; others need a broader plan. We will talk through your priorities, the existing kitchen, and the scope that makes sense for your home.</p></section>
          <section><h2>What your kitchen project can include</h2><p>Depending on your goals, a project might include <Link href="/services/cabinet-sales-installation">new cabinets and professional installation</Link>, layout and storage improvements, and <Link href="/services/custom-carpentry">trim and finish carpentry</Link>. Jason can discuss how those details fit together with your countertops, appliances, and existing home.</p><p>Have more than one room in mind? Explore our <Link href="/services/bathroom-remodeling">bathroom remodeling</Link> service or see <Link href="/services">all remodeling and carpentry services</Link>.</p></section>
          <section><h2>See a real kitchen project</h2><p>In Worthington Springs, Ridge Point completed a kitchen remodel with white cabinetry, crown molding, updated countertops, a large island, and a sliding barn door. You can see this project and other local work in our <Link href="/projects#projects-top">project gallery</Link>.</p><p>Want to hear from homeowners who have worked with us? <Link href="/#reviews">Read our client reviews</Link>.</p></section>
          <section><h2>What happens when you reach out?</h2><p>Tell Jason about the kitchen, what you want to change, and where the home is located. Photos, rough measurements, and ideas are helpful, but you do not need a finished plan. Jason can review the details and talk through the next step for an estimate.</p></section>
          <section className="kitchen-faq"><h2>Kitchen remodeling questions</h2><details><summary>Does Ridge Point serve my area?</summary><p>Ridge Point is based in Lake Butler and serves nearby North Florida communities, generally within roughly a 60-minute drive. Coverage depends on your location and project. <Link href="/areas-we-serve">See our service area</Link> or call Jason at <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a> to confirm.</p></details>{[service.serviceFaqs[0], service.serviceFaqs[2]].map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
          <section><h2>Where we work</h2><p>Ridge Point is based in Lake Butler and serves nearby North Florida communities, generally within roughly a 60-minute drive. Availability depends on the location and project. <Link href="/areas-we-serve">See our service area</Link>, or call Jason to discuss your address.</p></section>
          <section className="kitchen-next-step"><div><p className="eyebrow">A practical next step</p><h2>Let’s talk about your kitchen.</h2><p>Share what is on your mind and we’ll talk through the project together.</p></div><div className="kitchen-actions"><Link className="button" href="/contact">Request a free estimate</Link><a className="button button-outline" href={`tel:${site.phone}`}>Call Jason {site.phoneDisplay}</a></div></section>
        </div>
      </article>
    </PageFrame>
  );
}
