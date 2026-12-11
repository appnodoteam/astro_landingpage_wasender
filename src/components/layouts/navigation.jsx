import navigation from "@data/navigation.json";

// Se renderiza solo en el servidor (sin client:load). El fondo fijo al hacer
// scroll y el cambio de fondo del menú móvil los maneja el script en línea de
// Layout.astro; el despliegue del menú lo hace el collapse de Bootstrap.
export default function Navigation({ pageUrl }) {
  return (
    <header>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <nav
        className="navbar navbar-expand-lg position-fixed w-100 zindex-dropdown"
        id="mainnavigationBar"
        aria-label="Principal"
      >
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            <img
              src={navigation.logo}
              alt={navigation.logo_alt}
              width="212"
              height="50"
            />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Abrir menú"
          >
            <span className="navbar-toggler-default">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <line x1="3.5" y1="5.5" x2="21.5" y2="5.5" stroke="#292D32" strokeWidth="3" strokeLinecap="round" />
                <line x1="4.5" y1="12.5" x2="21.5" y2="12.5" stroke="#292D32" strokeWidth="3" strokeLinecap="round" />
                <line x1="11.5" y1="19.5" x2="21.5" y2="19.5" stroke="#292D32" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            <span className="navbar-toggler-toggled">
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path d="M21.5 6.5L6.5 21.5" stroke="#404152" strokeWidth="3" strokeLinecap="round" />
                <path d="M21.5 21.5L6.5 6.5" stroke="#404152" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-20 mb-lg-0">
              {navigation.items.map((link, i) => {
                const active = pageUrl === link.link;
                return (
                  <li key={i} className="nav-item">
                    <a
                      href={link.link}
                      className={`nav-link${active ? " active" : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      {link.text}
                    </a>
                  </li>
                );
              })}
              <li className="nav-item d-lg-none">
                <a href={navigation.btn.link} className="nav-link">
                  {navigation.btn.text}
                </a>
              </li>
            </ul>
          </div>
          <div className="d-none d-lg-block">
            <div className="nav-item">
              <a href={navigation.btn.link} className="btn btn-sm btn-links">
                {navigation.btn.text}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
