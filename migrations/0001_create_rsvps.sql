CREATE TABLE IF NOT EXISTS rsvps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  recipient_name TEXT NOT NULL,
  recipient_slug TEXT NOT NULL,
  attendee_name TEXT NOT NULL,
  attendance TEXT NOT NULL CHECK (attendance IN ('attending', 'not-attending')),
  guest_count INTEGER NOT NULL DEFAULT 1,
  message TEXT DEFAULT '',
  submitted_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rsvps_updated_at ON rsvps(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_rsvps_recipient_slug ON rsvps(recipient_slug);
CREATE INDEX IF NOT EXISTS idx_rsvps_attendance ON rsvps(attendance);
