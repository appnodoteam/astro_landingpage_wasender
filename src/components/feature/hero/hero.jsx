import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function FeatureHero(block) {
  return (
    <section className="feature-hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="feature-hero-content">
              <h1 className="">{block.title}</h1>
              <div
                dangerouslySetInnerHTML={{
                  __html: md.render(block.description),
                }}
              />
              <div className="d-block mb-6">
                {block.button && (
                  <a href={block.button.link} className="btn btn-primary btn-lg">
                    {block.button.text}
                  </a>
                )}
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="feature-hero-banner">
              <img
                src={block.image}
                alt={block.image_alt}
                width={block.image_width}
                height={block.image_height}
                fetchpriority="high"
                decoding="async"
              />
              <div className="shape">
                <img
                  src="/images/feature/effect-4.png"
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
