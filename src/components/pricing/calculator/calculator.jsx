import Icon from "@components/icon";

// Calculadora de precio por número de WhatsApp. El HTML sale con el total del
// valor inicial (se lee sin JavaScript); el script de Layout.astro lo actualiza
// al mover el control (atributos data-calc*). Pasado `max`, se muestra el bloque
// de contacto en lugar del total.
function money(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

export default function PricingCalculator(block) {
  const price = Number(block.price_per_number) || 0;
  const min = Number(block.min) || 1;
  const max = Number(block.max) || 10;
  const initial = Math.min(Math.max(Number(block.default) || min, min), max);
  const singular = block.unit_label || "número";
  const plural = block.unit_label_plural || "números";
  const symbol = block.currency_symbol || "$";
  const fill = ((initial - min) / (max + 1 - min)) * 100;

  return (
    <section className="pricing-calc">
      <div className="container">
        <div
          className="pricing-calc-card"
          data-calc
          data-price={price}
          data-min={min}
          data-max={max}
          data-singular={singular}
          data-plural={plural}
        >
          <div className="row g-0">
            <div className="col-lg-7">
              <div className="pricing-calc-controls">
                <h2 className="h3">{block.title}</h2>
                {block.description && <p className="pricing-calc-lead">{block.description}</p>}

                <label className="pricing-calc-label" htmlFor="calc-numeros">
                  {block.question || "¿Cuántos números de WhatsApp vas a conectar?"}
                </label>
                <div className="pricing-calc-stepper">
                  <button type="button" className="pricing-calc-step" data-calc-step="-1" aria-label="Quitar un número" disabled={initial <= min}>
                    −
                  </button>
                  <p className="pricing-calc-count">
                    <span data-calc-count>{initial}</span>{" "}
                    <span className="pricing-calc-unit" data-calc-unit>
                      {initial === 1 ? singular : plural}
                    </span>
                  </p>
                  <button type="button" className="pricing-calc-step" data-calc-step="1" aria-label="Agregar un número">
                    +
                  </button>
                </div>
                <input
                  id="calc-numeros"
                  className="pricing-calc-range"
                  type="range"
                  min={min}
                  max={max + 1}
                  step="1"
                  defaultValue={initial}
                  aria-valuetext={`${initial} ${initial === 1 ? singular : plural}`}
                  style={{ "--fill": `${fill}%` }}
                />
                <div className="pricing-calc-scale" aria-hidden="true">
                  <span>{min}</span>
                  <span>{max}</span>
                  <span>{max + 1}+</span>
                </div>

                {block.features && block.features.length > 0 && (
                  <ul className="pricing-calc-features list-unstyled">
                    {block.features.map((feature, i) => (
                      <li key={i}>
                        {Icon({ icon: "Check", size: 20 })}
                        {feature.item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="col-lg-5">
              <div className="pricing-calc-summary" aria-live="polite">
                <div data-calc-normal>
                  <p className="pricing-calc-summary-label">Total de WhaCloud</p>
                  <p className="pricing-calc-total">
                    {symbol}
                    <span data-calc-total>{money(initial * price)}</span>
                    <small>
                      {block.currency_code ? ` ${block.currency_code}` : ""}
                      {block.period}
                    </small>
                  </p>
                  <p className="pricing-calc-breakdown">
                    <span data-calc-breakdown>
                      {initial} × {symbol}
                      {money(price)}
                    </span>{" "}
                    por {singular}
                    {block.period}
                  </p>
                  {block.note && <p className="pricing-calc-note">{block.note}</p>}
                  {block.button && (
                    <a href={block.button.link} className="btn btn-lg btn-white">
                      {block.button.text}
                    </a>
                  )}
                </div>

                <div data-calc-over hidden>
                  <p className="pricing-calc-summary-label">Más de {max} {plural}</p>
                  <p className="pricing-calc-over-title">{block.contact?.title}</p>
                  {block.contact?.description && (
                    <p className="pricing-calc-note">{block.contact.description}</p>
                  )}
                  {block.contact?.button && (
                    <a
                      href={block.contact.button.link}
                      className="btn btn-lg btn-white"
                      target={block.contact.button.link.startsWith("http") ? "_blank" : undefined}
                      rel={block.contact.button.link.startsWith("http") ? "noopener" : undefined}
                    >
                      {Icon({ icon: "WhatsApp", size: 20, className: "me-2" })}
                      {block.contact.button.text}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
