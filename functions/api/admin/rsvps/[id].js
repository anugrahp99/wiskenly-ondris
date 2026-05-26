import { requireAdmin } from "../../../_shared/auth.js";
import { json, errorResponse, noContent } from "../../../_shared/http.js";

function parseId(params) {
  const id = Number.parseInt(params.id || "", 10);
  return Number.isFinite(id) && id > 0 ? id : null;
}

export async function onRequestDelete(context) {
  const auth = requireAdmin(context.request, context.env);
  if (!auth.ok) {
    return auth.response;
  }

  const db = context.env.DB;
  if (!db) {
    return errorResponse("Database belum dikonfigurasi.", 500);
  }

  const id = parseId(context.params);
  if (!id) {
    return errorResponse("ID RSVP tidak valid.", 422);
  }

  const result = await db.prepare("DELETE FROM rsvps WHERE id = ?").bind(id).run();
  if (!result.meta.changes) {
    return errorResponse("RSVP tidak ditemukan.", 404);
  }

  return noContent();
}

export async function onRequestPut(context) {
  const auth = requireAdmin(context.request, context.env);
  if (!auth.ok) {
    return auth.response;
  }

  const db = context.env.DB;
  if (!db) {
    return errorResponse("Database belum dikonfigurasi.", 500);
  }

  const id = parseId(context.params);
  if (!id) {
    return errorResponse("ID RSVP tidak valid.", 422);
  }

  let payload;
  try {
    payload = await context.request.json();
  } catch {
    return errorResponse("Payload perubahan RSVP tidak valid.");
  }

  const attendeeName = String(payload.attendeeName || "").trim();
  const attendance = String(payload.attendance || "").trim();
  const message = String(payload.message || "").trim().slice(0, 600);
  let guestCount = Number.parseInt(payload.guestCount ?? "1", 10);

  if (!attendeeName) {
    return errorResponse("Nama pengisi RSVP wajib diisi.", 422);
  }

  if (!["attending", "not-attending"].includes(attendance)) {
    return errorResponse("Status kehadiran tidak valid.", 422);
  }

  if (!Number.isFinite(guestCount) || guestCount < 1) {
    guestCount = 1;
  }

  if (attendance === "not-attending") {
    guestCount = 0;
  }

  const updatedAt = new Date().toISOString();
  const result = await db
    .prepare(
      `
        UPDATE rsvps
        SET attendee_name = ?,
            attendance = ?,
            guest_count = ?,
            message = ?,
            updated_at = ?
        WHERE id = ?
      `
    )
    .bind(attendeeName, attendance, guestCount, message, updatedAt, id)
    .run();

  if (!result.meta.changes) {
    return errorResponse("RSVP tidak ditemukan.", 404);
  }

  return json({
    ok: true,
    message: "RSVP berhasil diperbarui.",
  });
}
