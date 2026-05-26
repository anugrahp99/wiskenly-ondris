import { json, errorResponse } from "../_shared/http.js";
import { validateRsvp } from "../_shared/rsvp.js";

export async function onRequestPost(context) {
  const db = context.env.DB;
  if (!db) {
    return errorResponse("Database belum dikonfigurasi.", 500);
  }

  let payload;
  try {
    payload = await context.request.json();
  } catch {
    return errorResponse("Payload RSVP tidak valid.");
  }

  const validation = validateRsvp(payload);
  if (!validation.ok) {
    return errorResponse(validation.message, 422);
  }

  const now = new Date().toISOString();
  const { recipientName, recipientSlug, attendeeName, attendance, guestCount, message } = validation.value;

  const result = await db
    .prepare(
      `
        INSERT INTO rsvps (
          recipient_name,
          recipient_slug,
          attendee_name,
          attendance,
          guest_count,
          message,
          submitted_at,
          updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `
    )
    .bind(recipientName, recipientSlug, attendeeName, attendance, guestCount, message, now, now)
    .run();

  return json(
    {
      ok: true,
      message: "Terima kasih. RSVP dan ucapan Anda sudah tercatat.",
      rsvp: {
        id: result.meta.last_row_id,
        recipientName,
        attendeeName,
        attendance,
        guestCount,
        message,
        updatedAt: now,
      },
    },
    { status: 201 }
  );
}
