// Runs in front of the static assets (run_worker_first): sends http:// and www. to
// https://476124.xyz, then serves ./public with security headers. Other hosts (localhost
// during `wrangler dev`) are never redirected.
const CANONICAL_HOST = '476124.xyz';
const ALIAS_HOSTS = new Set([CANONICAL_HOST, `www.${CANONICAL_HOST}`]);

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' https://fonts.googleapis.com",
    'font-src https://fonts.gstatic.com',
    "img-src 'self' data:",
    "connect-src 'self'",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; '),
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (ALIAS_HOSTS.has(url.hostname) && (url.protocol === 'http:' || url.hostname !== CANONICAL_HOST)) {
      url.protocol = 'https:';
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) response.headers.set(name, value);
    // CSS/JS are not fingerprinted, so cache briefly and revalidate via ETag.
    if (url.pathname.startsWith('/assets/') && asset.ok) {
      response.headers.set('Cache-Control', 'public, max-age=3600, must-revalidate');
    }
    return response;
  },
};
