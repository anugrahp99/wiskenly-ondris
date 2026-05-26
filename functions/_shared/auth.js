import { errorResponse } from "./http.js";

function extractToken(request) {
  const authorization = request.headers.get("authorization") || "";
  if (authorization.toLowerCase().startsWith("bearer ")) {
    return authorization.slice(7).trim();
  }

  return request.headers.get("x-admin-token")?.trim() || "";
}

export function requireAdmin(request, env) {
  const configuredToken = env.ADMIN_TOKEN?.trim();

  if (!configuredToken) {
    return {
      ok: false,
      response: errorResponse("ADMIN_TOKEN belum dikonfigurasi di Cloudflare Pages.", 500),
    };
  }

  const requestToken = extractToken(request);
  if (!requestToken || requestToken !== configuredToken) {
    return {
      ok: false,
      response: errorResponse("Token admin tidak valid.", 401),
    };
  }

  return { ok: true };
}
