export function json(data, init = {}) {
  const headers = new Headers(init.headers || {});
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", "no-store");

  return new Response(JSON.stringify(data), {
    ...init,
    headers,
  });
}

export function errorResponse(message, status = 400, details) {
  return json(
    {
      ok: false,
      message,
      ...(details ? { details } : {}),
    },
    { status }
  );
}

export function noContent() {
  return new Response(null, { status: 204 });
}

export function methodNotAllowed(allowed) {
  return new Response("Method Not Allowed", {
    status: 405,
    headers: {
      allow: allowed.join(", "),
    },
  });
}
