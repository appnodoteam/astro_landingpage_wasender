export default function GlobalError(block) {
  return (
    <section className="error py-xxl-12 py-lg-9 py-10 py-sm-6">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="error-content text-center">
              <img src={block.image} alt={block.image_alt} width="500" height="482" />
              <h1 className="h3 my-5">{block.description}</h1>
              <a href="/" className="btn btn-lg btn-primary">
                Volver al inicio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
