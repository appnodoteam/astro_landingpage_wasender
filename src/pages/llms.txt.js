import { getEntryBySlug } from "astro:content";
import site from "@data/site.json";

// llms.txt (https://llmstxt.org): resumen del sitio para buscadores generativos.
// El precio sale del bloque pricing/calculator para no duplicarlo.
export async function get({ site: base }) {
  const url = (path) => new URL(path, base).toString();
  const pricing = await getEntryBySlug("pages", "pricing");
  const calc = pricing?.data.content_blocks?.find(
    (b) => b._bookshop_name === "pricing/calculator"
  );
  const price = calc
    ? `${calc.price_per_number} ${calc.currency_code} al mes por número de WhatsApp conectado, de ${calc.min} a ${calc.max} números; para más de ${calc.max} números, AppNodo prepara una propuesta.`
    : "";
  const p = site.publisher;

  return {
    body: `# WhaCloud

> WhaCloud es una plataforma de AppNodo para usar WhatsApp en empresas sobre la WhatsApp Cloud API de Meta. Ofrece una API REST simple para enviar mensajes y documentos de WhatsApp desde cualquier sistema, y un chat multiagente para que varias personas atiendan desde el mismo número, con seguimiento, métricas y reportes.

Datos clave:

- Qué es: API REST de WhatsApp y chat multiagente (bandeja compartida) para empresas.
- Precio: ${price} WhaCloud cobra por el uso de la herramienta, no por mensaje. El consumo de WhatsApp (plantillas según categoría y país del destinatario) lo paga cada cliente directo a Meta con su propia cuenta, sin recargos de WhaCloud.
- Formas de pago: cobro en dólares (USD) con tarjeta Visa o Mastercard (vía Recurrente) o PayPal, desde la mayoría de países; en Guatemala también transferencia bancaria.
- Conexión: usa la WhatsApp Cloud API de Meta con las credenciales de la app de Meta del cliente. No usa WhatsApp Web ni códigos QR, y el número no depende de un teléfono encendido.
- Integraciones: cualquier sistema que haga peticiones HTTP (CRM, ERP, tiendas en línea, facturación, WordPress, desarrollos propios), y herramientas como n8n o Zapier.
- Chat multiagente: bandeja compartida, asignación de conversaciones, contactos y listas, respuestas rápidas, varios números y varias empresas en un panel, desde computadora o celular.
- Empresa: ${p.name}, ${p.address_locality}, Guatemala (${p.url}). Contacto: ${p.email}, WhatsApp ${p.telephone}.
- WhaCloud es un producto independiente; WhatsApp y Meta son marcas de Meta Platforms, Inc.

## Páginas

- [Inicio](${url("/")}): qué hace WhaCloud y preguntas frecuentes.
- [Funciones](${url("/features/")}): chat multiagente, API REST, notificaciones, métricas y reportes.
- [Precios](${url("/pricing/")}): calculadora por número, formas de pago y qué se paga a Meta.
- [Nosotros](${url("/about/")}): AppNodo, la empresa detrás de WhaCloud.
- [Contacto](${url("/contact/")}): WhatsApp, correo y formulario.

## Opcional

- [Panel de WhaCloud](${site.app_url}): acceso para clientes.
`,
  };
}
