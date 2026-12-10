import type { Metadata } from "next";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { EnquiryForm } from "../components/EnquiryForm";

export const metadata: Metadata = {
  title: "Services, Repair & Fabrication | MP&E Technology Malaysia",

  description:
    "MP&E Technology Works designs and fabricates hydraulic parts and systems, electrical automation control systems, and metal processing & engineering works, and supplies, services and repairs hydraulic parts and systems.",

  alternates: {
    canonical: "/services",
  },
};

const services = [
  {
    number: "01",
    title: "Hydraulic part & system",
    copy: "Hydraulic parts and systems.",
    points: ["Design & fabricate", "Supply", "Service & repair"],
  },
  {
    number: "02",
    title: "Electrical automation control system",
    copy: "Electrical automation control systems.",
    points: ["Design & fabricate"],
  },
  {
    number: "03",
    title: "Metal processing & engineering works",
    copy: "Metal processing and engineering works.",
    points: ["Design & fabricate"],
  },
  {
    number: "04",
    title: "Product specialist",
    copy: "Electric motors, gear reducers, pumps, bearings and power transmission products.",
    points: ["Supply"],
  },
];

const projectCount = 4;

export default function ServicesPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-hero catalog-hero" data-reveal="up">
        <p className="eyebrow"><span /> SERVICES</p>
        <h1>Design, fabricate, service &amp; repair.</h1>
        <p>
          We design and fabricate hydraulic parts and systems, electrical
          automation control systems, and metal processing &amp; engineering
          works, and we supply, service and repair hydraulic parts and systems.
        </p>
      </section>

      <section className="section category-section">
        <div className="section-heading" data-reveal="up">
          <p className="eyebrow"><span /> WHAT WE DO</p>
          <h2>
            One stop shop<br />
            for all <em>industry.</em>
          </h2>
          <p>
            Due to our large product range, we aim to be a one stop shop for
            all industry.
          </p>
        </div>
        <div className="category-grid" data-reveal="stagger" data-reveal-delay="1">
          {services.map((service) => (
            <article className="category-card service-card" key={service.number}>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <ul className="service-points">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section project-section" id="previous-jobs">
        <div className="section-heading" data-reveal="up">
          <p className="eyebrow"><span /> OUR PREVIOUS JOBS</p>
          <h2>
            Before &amp;<br />
            <em>after.</em>
          </h2>
          <p>
            Metal processing &amp; engineering works from our previous jobs.
          </p>
        </div>
        <div className="project-grid" data-reveal="stagger" data-reveal-delay="1">
          {Array.from({ length: projectCount }, (_, index) => {
            const job = index + 1;
            return (
              <article className="project-card" key={job}>
                <div className="project-compare">
                  <figure>
                    <img src={`/projects/job-${job}-before.jpg`} alt={`Job ${job} before machining`} loading="lazy" decoding="async" />
                    <figcaption className="tag-before">Before</figcaption>
                  </figure>
                  <span className="project-arrow" aria-hidden="true">→</span>
                  <figure>
                    <img src={`/projects/job-${job}-after.jpg`} alt={`Job ${job} after machining`} loading="lazy" decoding="async" />
                    <figcaption className="tag-after">After</figcaption>
                  </figure>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="contact-layout" id="request">
        <div className="contact-intro" data-reveal="left">
          <p className="eyebrow light"><span /> REPAIR, SERVICING &amp; CUSTOM WORK</p>
          <h2>Tell us what<br />you <em>need.</em></h2>
          <p>
            For a repair, share the equipment type, brand, model or fault. For
            custom work, share your drawing, part reference, material or
            quantity. We&apos;ll get back to you with next steps.
          </p>
          <div className="contact-points">
            <div><span>01</span><strong>Roger Poon</strong><p>016-201 2201 (H/P &amp; WhatsApp)</p></div>
            <div><span>02</span><strong>Terry Poon</strong><p>012-361 2312 (H/P &amp; WhatsApp)</p></div>
          </div>
        </div>
        <div className="contact-form-wrap" data-reveal="right" data-reveal-delay="1">
          <p className="form-kicker">SEND A REQUEST</p>
          <h2>How can we help?</h2>
          <EnquiryForm enquiryTypes={["repair", "customization"]} submitLabel="Send request" />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
