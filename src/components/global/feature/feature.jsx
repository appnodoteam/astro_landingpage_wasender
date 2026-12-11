import MarkdownIt from "markdown-it";
import Icon from "@components/icon";
const md = new MarkdownIt({ html: true });

function Banner({ block, effect }) {
  return (
    <div className="feature-item-banner mb-sm-8 mb-lg-10 mb-xxl-15 mb-7">
      <div className="card-image">
        <img
          src={block.image}
          alt={block.image_alt}
          width={block.image_width}
          height={block.image_height}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={effect}></div>
    </div>
  );
}

function Content({ block }) {
  return (
    <div className="feature-item-content mb-xl-15 mb-md-10 mb-7 ps-xxl-8 ps-0">
      <h2 className="pe-xl-0">{block.title}</h2>
      <div
        dangerouslySetInnerHTML={{ __html: md.render(block.description || "") }}
      />
      {block.button && (
        <div className="Learn-more">
          <a href={block.button.link}>
            {block.button.text}
            {Icon({ icon: "ArrowRight", size: 20 })}
          </a>
        </div>
      )}
    </div>
  );
}

export default function GlobalFeature(block) {
  return (
    <section className="feature pt-sm-10 pt-5 pb-4">
      <div className="container">
        {!block.image ? (
          <div className="row">
            <div className="col-lg-8 mx-auto text-lg-center">
              {Content({ block: block })}
            </div>
          </div>
        ) : block.reversed ? (
          <div className="row align-items-center">
            <div className="col-lg-6">
              {Banner({ block: block, effect: "effect-one" })}
            </div>
            <div className="col-lg-6">
              {Content({ block: block })}
            </div>
          </div>
        ) : (
          <div className="row align-items-center">
            <div className="col-lg-6 order-2 order-lg-1">
              {Content({ block: block })}
            </div>
            <div className="col-lg-6 order-1 order-lg-2">
              {Banner({ block: block, effect: "effect-two" })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
