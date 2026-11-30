// Cloudflare Pages middleware for the partner portal: the old host 301s to the
// new one, keeping path, query and (in the browser) any #fragment. Every other
// request passes straight through to the static build.
export const onRequest = ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname !== "partners.joatkenya.com") return next();
  url.hostname = "partners.joat-global.com";
  return Response.redirect(url.toString(), 301);
};
