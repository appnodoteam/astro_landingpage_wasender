import footer from "@data/footer.json";
import Icon from "@components/icon";
import Logo from "@components/logo";

export default function Footer({}) {
  return (
    <footer className="footer pt-xxl-19 pt-8 pb-sm-7 pb-5" id="footer">
      <div className="container-fluid">
        <div className="footer-wrapper">
          <div className="row">
            <div className="col-12 col-lg-4 me-auto order-2 order-lg-1">
              <div className="footer-logo mt-7 mt-md-0">
                <a href={footer.logo_url} aria-label="WhaCloud, inicio">
                  {Logo({ id: "footer-logo", dark: true })}
                </a>
                {footer.tagline && <p>{footer.tagline}</p>}
                <p>
                  © {new Date().getFullYear()} {footer.copyright}
                </p>
                {footer.disclaimer && (
                  <p className="footer-disclaimer">{footer.disclaimer}</p>
                )}
              </div>
              <div className="social-icon">
                <ul className="list-unstyled">
                  {footer.social.map((link, i) => (
                    <li key={i}>
                      <a href={link.link} aria-label={link.label} rel="noopener">
                        {Icon({ icon: link.icon, size: 28 })}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {footer.sections.map((section, i) => (
              <div className="col-6 col-md-3 col-lg-2 order-1" key={i}>
                <div className="footer-widget">
                  <h2 className="h3">{section.title}</h2>
                  <ul className="list-unstyled">
                    {section.links.map((link, j) => (
                      <li key={j}>
                        <a href={link.link}>{link.text}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
