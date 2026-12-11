import Icon from "@components/icon";

// El formulario no tiene backend: al enviarlo, el script de Layout.astro arma
// el mensaje y abre WhatsApp (wa.me) con el texto ya escrito. Sin JavaScript,
// el enlace directo a WhatsApp sigue funcionando.
export default function ContactForm(block) {
  const waNumber = (block.whatsapp?.number || "").replace(/\D/g, "");
  return (
    <section className="contact">
      <div className="container">
        <div className="row">
          <div className="col-lg-5 me-auto order-2 order-lg-1">
            <div className="contact-form-Information">
              <div className="address">
                {block.address && (
                  <>
                    <h2 className="h3">{block.address.heading}</h2>
                    <p>{block.address.address}</p>
                  </>
                )}
                {block.whatsapp && (
                  <div className="item mb-4">
                    <h2 className="h3">{block.whatsapp.heading}</h2>
                    <a href={`https://wa.me/${waNumber}`} rel="noopener">
                      {block.whatsapp.label}
                      <span>
                        {Icon({ icon: "WhatsApp", size: 24 })}
                      </span>
                    </a>
                  </div>
                )}
                {block.phone && (
                  <div className="item mb-4">
                    <h2 className="h3">{block.phone.heading}</h2>
                    <a href={`tel:${block.phone.cell.replace(/[^\d+]/g, "")}`}>
                      {block.phone.cell}
                      <span>
                        <img src={block.phone.image} alt="" width="24" height="24" loading="lazy" />
                      </span>
                    </a>
                  </div>
                )}
                {block.email && (
                  <div className="item">
                    <h2 className="h3">{block.email.heading}</h2>
                    <a href={`mailto:${block.email.email}`}>
                      {block.email.email}
                      <span>
                        <img src={block.email.image} alt="" width="24" height="24" loading="lazy" />
                      </span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="col-lg-6 order-1 order-lg-2">
            <div className="contact-form">
              {block.form && (
                <form data-whatsapp={waNumber}>
                  <h2 className="h3">{block.form.heading}</h2>
                  {block.form.intro && <p>{block.form.intro}</p>}
                  {block.form.fields.map((field) => (
                    <div className="col-md-12" key={field.name}>
                      <label htmlFor={`contact-${field.name}`} className="label">
                        {field.heading}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea
                          className="form-control mb-4"
                          id={`contact-${field.name}`}
                          name={field.name}
                          placeholder={field.placeholder}
                          rows="6"
                          required={field.required}
                        />
                      ) : (
                        <input
                          type={field.type || "text"}
                          className="form-control mb-4"
                          id={`contact-${field.name}`}
                          name={field.name}
                          data-label={field.heading}
                          placeholder={field.placeholder}
                          autoComplete={field.autocomplete}
                          required={field.required}
                        />
                      )}
                    </div>
                  ))}
                  {block.form.submit_button && (
                    <div className="col-12">
                      <button type="submit" className="btn btn-primary btn-lg mt-3">
                        <span className="position-relative">
                          {block.form.submit_button.text}
                        </span>
                      </button>
                    </div>
                  )}
                </form>
              )}
              <div className="effect"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
