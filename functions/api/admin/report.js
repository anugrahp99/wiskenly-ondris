import { requireAdmin } from "../../_shared/auth.js";
import { json, errorResponse } from "../../_shared/http.js";

function escapeLike(value) {
  return value.replace(/[%_]/g, "\\$&");
}

export async function onRequestGet(context) {
  const auth = requireAdmin(context.request, context.env);
  if (!auth.ok) {
    return auth.response;
  }

  const db = context.env.DB;
  if (!db) {
    return errorResponse("Database belum dikonfigurasi.", 500);
  }

  const url = new URL(context.request.url);
  const search = url.searchParams.get("search")?.trim() || "";
  const searchPattern = search ? `%${escapeLike(search)}%` : null;

  const summary = await db
    .prepare(
      `
        SELECT
          COUNT(*) AS totalResponses,
          COALESCE(SUM(CASE WHEN attendance = 'attending' THEN 1 ELSE 0 END), 0) AS attendingCount,
          COALESCE(SUM(CASE WHEN attendance = 'not-attending' THEN 1 ELSE 0 END), 0) AS notAttendingCount,
          COALESCE(SUM(CASE WHEN attendance = 'attending' THEN guest_count ELSE 0 END), 0) AS totalGuestsAttending
        FROM rsvps
      `
    )
    .first();

  const rowsQuery = search
    ? db
        .prepare(
          `
            SELECT
              id,
              recipient_name AS recipientName,
              attendee_name AS attendeeName,
              attendance,
              guest_count AS guestCount,
              message,
              submitted_at AS submittedAt,
              updated_at AS updatedAt
            FROM rsvps
            WHERE recipient_name LIKE ? ESCAPE '\\'
               OR attendee_name LIKE ? ESCAPE '\\'
               OR message LIKE ? ESCAPE '\\'
            ORDER BY datetime(updated_at) DESC
          `
        )
        .bind(searchPattern, searchPattern, searchPattern)
    : db.prepare(
        `
          SELECT
            id,
            recipient_name AS recipientName,
            attendee_name AS attendeeName,
            attendance,
            guest_count AS guestCount,
            message,
            submitted_at AS submittedAt,
            updated_at AS updatedAt
          FROM rsvps
          ORDER BY datetime(updated_at) DESC
        `
      );

  const { results } = await rowsQuery.all();

  return json({
    ok: true,
    summary: {
      totalResponses: Number(summary?.totalResponses || 0),
      attendingCount: Number(summary?.attendingCount || 0),
      notAttendingCount: Number(summary?.notAttendingCount || 0),
      totalGuestsAttending: Number(summary?.totalGuestsAttending || 0),
    },
    rows: results || [],
  });
}
