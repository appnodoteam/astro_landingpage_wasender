// Logo de WhaCloud, igual al de la app (GoWhaCloud/web/src/components/Logo.tsx):
// marca de burbuja con degradado verde azulado + "Wha" y "Cloud" en color.
// `id` distinto por instancia para que los degradados no choquen en la página.
export default function Logo({ id = "wc", dark = false, size = 36 }) {
  const grad = `${id}-g`;
  return (
    <span className={`wc-logo${dark ? " wc-logo--dark" : ""}`}>
      <svg
        viewBox="0 0 32 32"
        width={size}
        height={size}
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{
          __html: `<defs><linearGradient id="${grad}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2dd4bf"/><stop offset="1" stop-color="#0e7490"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#${grad})"/><path d="M9 21.5 10.2 18A7 7 0 1 1 13 20.7Z" fill="#fff"/><circle cx="13.5" cy="14" r="1.2" fill="#0e7490"/><circle cx="16.5" cy="14" r="1.2" fill="#0e7490"/><circle cx="19.5" cy="14" r="1.2" fill="#0e7490"/>`,
        }}
      ></svg>
      <span className="wc-logo__text">
        Wha<span className="wc-logo__accent">Cloud</span>
      </span>
    </span>
  );
}
