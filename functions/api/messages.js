import { json, errorResponse } from "../_shared/http.js";

export async function onRequestGet(context) {
  const db = context.env.DB;
  if (!db) {
    return errorResponse("Database belum dikonfigurasi.", 500);
  }

  const { results } = await db
    .prepare(
      `
        SELECT
          id,
          attendee_name AS attendeeName,
          recipient_name AS recipientName,
          message,
          updated_at AS updatedAt
        FROM rsvps
        WHERE message IS NOT NULL
          AND TRIM(message) <> ''
        ORDER BY datetime(updated_at) DESC
        LIMIT 12
      `
    )
    .all();

  return json({
    ok: true,
    messages: results || [],
  });
}
