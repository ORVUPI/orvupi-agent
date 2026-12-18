// /en/academy, /pt-br/academy, /ja/academy y /ko/academy no tienen HTML propio.
// Academy está en español. Estas URL devolvían 404: se llevan a la ruta que sí existe.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const dest = url.pathname.replace(/^\/(?:en|pt-br|ja|ko)(?=\/academy(?:\/|$))/, "") || "/academy/";
  return Response.redirect(new URL(dest + url.search, url.origin), 301);
}
