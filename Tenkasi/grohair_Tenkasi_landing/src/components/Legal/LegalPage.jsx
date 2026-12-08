import { Link } from "react-router-dom";
import { CLINIC, LEGAL_NAV, LEGAL_PAGES } from "./legalContent.js";
import "./Legal.css";

// A list item is either a plain string or { label, href } for an external link.
function ListItem({ item }) {
  if (typeof item === "string") return <li>{item}</li>;
  return (
    <li>
      {item.href ? (
        <a href={item.href} target="_blank" rel="noreferrer">
          {item.label}
        </a>
      ) : (
        item.label
      )}
    </li>
  );
}

// Renders one legal document. Header and footer come from Layout, so this
// component draws only the document body.
export default function LegalPage({ slug }) {
  const page = LEGAL_PAGES[slug];

  if (!page) return null;

  const sectionId = (i) => `sec-${i + 1}`;

  return (
    <div className="legal-page">
      <div className="legal-hero">
        <div className="container">
          <span className="legal-eyebrow">Legal</span>
          <h1>{page.title}</h1>
          <p className="legal-updated">Last updated: {page.updated}</p>
        </div>
      </div>

      <div className="legal-body">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 order-lg-2 d-none d-lg-block">
              <nav className="legal-toc" aria-label="On this page">
                <h3>On this page</h3>
                <ol>
                  {page.sections.map((section, i) => (
                    <li key={section.h}>
                      <a href={`#${sectionId(i)}`}>{section.h}</a>
                    </li>
                  ))}
                  <li>
                    <a href="#sec-contact">Contact Us</a>
                  </li>
                </ol>
              </nav>
            </div>

            <div className="col-lg-8 order-lg-1">
              <p className="legal-intro">{page.intro}</p>

              {page.sections.map((section, i) => (
                <section key={section.h} id={sectionId(i)} className="legal-section">
                  <h2>
                    <span className="legal-num">{i + 1}</span>
                    {section.h}
                  </h2>

                  {section.p?.map((text) => (
                    <p key={text}>{text}</p>
                  ))}

                  {section.ul && (
                    <ul>
                      {section.ul.map((item) => (
                        <ListItem key={typeof item === "string" ? item : item.label} item={item} />
                      ))}
                    </ul>
                  )}

                  {section.pAfter?.map((text) => (
                    <p key={text}>{text}</p>
                  ))}

                  {section.ulAfter && (
                    <ul>
                      {section.ulAfter.map((item) => (
                        <ListItem key={typeof item === "string" ? item : item.label} item={item} />
                      ))}
                    </ul>
                  )}

                  {section.note && <p className="legal-note">{section.note}</p>}
                </section>
              ))}

              <div className="legal-contact" id="sec-contact">
                <h2>
                  <span className="legal-num">{page.sections.length + 1}</span>
                  Contact Us
                </h2>
                <p className="legal-contact-name">{CLINIC.name}</p>
                <p>{CLINIC.address}</p>
                <p>
                  Phone: <a href={CLINIC.phoneHref}>{CLINIC.phone}</a>
                </p>
                <p>
                  Email: <a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>
                </p>
              </div>

              <div className="legal-other">
                <h2>Other Policies</h2>
                {LEGAL_NAV.filter((item) => item.slug !== slug).map((item) => (
                  <Link key={item.slug} to={`/${item.slug}`}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
