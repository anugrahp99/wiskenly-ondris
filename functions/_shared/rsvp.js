export function normalizeRecipient(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ");
}

export function slugifyRecipient(value) {
  return normalizeRecipient(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function validateRsvp(payload) {
  const recipientName = normalizeRecipient(payload.recipientName || payload.recipient || "");
  const attendeeName = normalizeRecipient(payload.attendeeName || payload.name || "");
  const attendance = String(payload.attendance || "").trim();
  const message = String(payload.message || "")
    .trim()
    .slice(0, 600);

  let guestCount = Number.parseInt(payload.guestCount ?? payload.guests ?? "1", 10);

  if (!recipientName) {
    return { ok: false, message: "Nama penerima undangan wajib ada." };
  }

  if (!attendeeName) {
    return { ok: false, message: "Nama pengisi RSVP wajib diisi." };
  }

  if (!["attending", "not-attending"].includes(attendance)) {
    return { ok: false, message: "Status kehadiran tidak valid." };
  }

  if (!Number.isFinite(guestCount) || guestCount < 1) {
    guestCount = 1;
  }

  if (guestCount > 10) {
    guestCount = 10;
  }

  if (attendance === "not-attending") {
    guestCount = 0;
  }

  return {
    ok: true,
    value: {
      recipientName,
      recipientSlug: slugifyRecipient(recipientName),
      attendeeName,
      attendance,
      guestCount,
      message,
    },
  };
}
