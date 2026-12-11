import Icon from "@components/icon";

function Amount({ symbol, value, period }) {
  return (
    <>
      {symbol}
      {value}
      {period && <small className="pricing-period">{period}</small>}
    </>
  );
}

export default function PricingTier({ tier }) {
  const hasPrice = typeof tier.price === "number";
  let pricing;
  if (tier.has_discount && hasPrice) {
    pricing = (
      <div className="price">
        <p className="pricingtable">
          {Amount({ symbol: tier.currency_symbol, value: tier.discount_price, period: tier.period })}
        </p>
        <div className="discount">
          <p>
            <span className="visually-hidden">Antes </span>
            <s>
              {tier.currency_symbol}
              {tier.price}
            </s>
          </p>
        </div>
        <div className="shape-two top-0"></div>
      </div>
    );
  } else {
    pricing = (
      <div className="price">
        <p>
          <span>
            {hasPrice
              ? Amount({ symbol: tier.currency_symbol, value: tier.price, period: tier.period })
              : tier.price_label}
          </span>
        </p>
        <div className="shape-one"></div>
      </div>
    );
  }
  return (
    <div className="col-lg-4">
      <div className={`card pricing-item ${tier.highlight_tier ? "active" : ""}`}>
        <h2 className="h5 card-title">{tier.tier}</h2>
        <p className="card-text">{tier.description}</p>
        {pricing}
        <div className="card-body">
          <ul className="list-unstyled">
            {tier.features.map((feature, i) => (
              <li key={i} className={feature.active_feature ? "" : "deactive"}>
                {Icon({ icon: "Check", size: 20, className: feature.active_feature ? "" : "deactive" })}
                {feature.active_feature ? (
                  feature.item
                ) : (
                  <>
                    <span className="visually-hidden">No incluye: </span>
                    {feature.item}
                  </>
                )}
              </li>
            ))}
          </ul>
          <div className="link">
            {tier.button && (
              <a href={tier.button.link} className="btn btn-lg btn-white">
                {tier.button.text}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
