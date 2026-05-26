import "./admin.css";

const ADMIN_TOKEN_KEY = "wiskenly-ondris-admin-token";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatAttendance(value) {
  return value === "attending" ? "Hadir" : "Tidak Hadir";
}

function formatDateTime(value) {
  if (!value) {
    return "-";
  }

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

function App() {
  return `
    <main class="admin-shell">
      <div class="admin-inner">
        <header class="admin-header">
          <div>
            <p class="eyebrow">Admin RSVP</p>
            <h1>Wiskenly & Ondris</h1>
            <p>Panel ini menampilkan seluruh RSVP yang masuk dari website undangan.</p>
          </div>
          <div class="toolbar">
            <a class="secondary-button" href="/?to=Tamu%20Undangan">Buka Situs</a>
            <button class="secondary-button hidden" id="logoutButton" type="button">Keluar</button>
          </div>
        </header>

        <section class="panel" id="authPanel">
          <div class="auth-grid">
            <div>
              <p class="eyebrow">Akses Admin</p>
              <h2>Masukkan token admin.</h2>
              <p>Gunakan token yang Anda simpan di environment variable <code>ADMIN_TOKEN</code> pada Cloudflare Pages.</p>
            </div>
            <form class="field-grid" id="authForm">
              <label>
                Token Admin
                <input type="password" name="token" autocomplete="current-password" required />
              </label>
              <button class="button" type="submit">Masuk</button>
              <p class="status-text" id="authStatus" role="status"></p>
            </form>
          </div>
        </section>

        <section class="panel hidden" id="reportPanel">
          <div>
            <p class="eyebrow">Ringkasan</p>
            <h2>Laporan RSVP</h2>
            <p>Pantau siapa yang akan hadir, siapa yang berhalangan, dan semua ucapan yang masuk.</p>
          </div>
          <div class="stats-grid" id="statsGrid"></div>
          <div class="search-bar">
            <input id="searchInput" type="search" placeholder="Cari nama penerima, pengisi, atau isi pesan" />
            <button class="secondary-button" id="refreshButton" type="button">Muat Ulang</button>
            <button class="secondary-button" id="exportButton" type="button">Unduh CSV</button>
          </div>
          <p class="status-text" id="reportStatus" role="status"></p>
          <div class="table-wrap" id="reportTableWrap"></div>
          <form class="inline-editor hidden" id="editForm">
            <input type="hidden" name="id" />
            <div class="field-grid">
              <label>
                Nama Pengisi RSVP
                <input type="text" name="attendeeName" required />
              </label>
              <label>
                Kehadiran
                <select name="attendance" required>
                  <option value="attending">Hadir</option>
                  <option value="not-attending">Tidak Hadir</option>
                </select>
              </label>
              <label>
                Jumlah Tamu
                <input type="number" name="guestCount" min="0" max="10" required />
              </label>
              <label>
                Ucapan dan Doa
                <textarea name="message" rows="4"></textarea>
              </label>
            </div>
            <div class="toolbar">
              <button class="button" type="submit">Simpan Perubahan</button>
              <button class="secondary-button" id="cancelEditButton" type="button">Batal</button>
            </div>
            <p class="status-text" id="editStatus" role="status"></p>
          </form>
        </section>
      </div>
    </main>
  `;
}

document.querySelector("#root").innerHTML = App();

const authPanel = document.querySelector("#authPanel");
const reportPanel = document.querySelector("#reportPanel");
const authForm = document.querySelector("#authForm");
const authStatus = document.querySelector("#authStatus");
const logoutButton = document.querySelector("#logoutButton");
const statsGrid = document.querySelector("#statsGrid");
const searchInput = document.querySelector("#searchInput");
const refreshButton = document.querySelector("#refreshButton");
const exportButton = document.querySelector("#exportButton");
const reportStatus = document.querySelector("#reportStatus");
const reportTableWrap = document.querySelector("#reportTableWrap");
const editForm = document.querySelector("#editForm");
const editStatus = document.querySelector("#editStatus");
const cancelEditButton = document.querySelector("#cancelEditButton");

let adminToken = sessionStorage.getItem(ADMIN_TOKEN_KEY) || "";
let reportRows = [];

function setAuthenticatedState(isAuthenticated) {
  authPanel.classList.toggle("hidden", isAuthenticated);
  reportPanel.classList.toggle("hidden", !isAuthenticated);
  logoutButton.classList.toggle("hidden", !isAuthenticated);
}

function getAuthHeaders() {
  return {
    authorization: `Bearer ${adminToken}`,
  };
}

function renderStats(summary) {
  const items = [
    ["Total RSVP", summary.totalResponses],
    ["Hadir", summary.attendingCount],
    ["Tidak Hadir", summary.notAttendingCount],
    ["Total Tamu Hadir", summary.totalGuestsAttending],
  ];

  statsGrid.innerHTML = items
    .map(
      ([label, value]) => `
        <article class="stat-card">
          <span>${label}</span>
          <strong>${value}</strong>
        </article>
      `
    )
    .join("");
}

function renderTable(rows) {
  if (!rows.length) {
    reportTableWrap.innerHTML = `
      <div class="empty-state">
        <p>Belum ada RSVP yang masuk.</p>
      </div>
    `;
    return;
  }

  reportTableWrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Penerima Undangan</th>
          <th>Pengisi RSVP</th>
          <th>Status</th>
          <th>Tamu</th>
          <th>Ucapan</th>
          <th>Diperbarui</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (row) => `
              <tr>
                <td><strong>${escapeHtml(row.recipientName)}</strong></td>
                <td>${escapeHtml(row.attendeeName)}</td>
                <td>
                  <span class="pill ${row.attendance === "not-attending" ? "is-muted" : ""}">
                    ${formatAttendance(row.attendance)}
                  </span>
                </td>
                <td>${row.guestCount}</td>
                <td>${escapeHtml(row.message || "-")}</td>
                <td>${formatDateTime(row.updatedAt)}</td>
                <td>
                  <div class="row-actions">
                    <button class="secondary-button" type="button" data-edit-id="${row.id}">Edit</button>
                    <button class="danger-button" type="button" data-delete-id="${row.id}">Hapus</button>
                  </div>
                </td>
              </tr>
            `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function openEditForm(row) {
  editForm.classList.remove("hidden");
  editForm.elements.id.value = row.id;
  editForm.elements.attendeeName.value = row.attendeeName;
  editForm.elements.attendance.value = row.attendance;
  editForm.elements.guestCount.value = row.guestCount;
  editForm.elements.message.value = row.message || "";
  editStatus.textContent = "";
}

function closeEditForm() {
  editForm.reset();
  editForm.classList.add("hidden");
  editStatus.textContent = "";
}

async function fetchReport(search = "") {
  reportStatus.textContent = "Memuat data RSVP...";

  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  const response = await fetch(`/api/admin/report${query}`, {
    headers: getAuthHeaders(),
  });

  if (response.status === 401) {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    adminToken = "";
    setAuthenticatedState(false);
    reportStatus.textContent = "";
    authStatus.textContent = "Token admin tidak valid.";
    return;
  }

  const data = await response.json();
  if (!response.ok || !data.ok) {
    throw new Error(data.message || "Gagal memuat laporan RSVP.");
  }

  reportRows = data.rows || [];
  renderStats(data.summary);
  renderTable(reportRows);
  reportStatus.textContent = `Menampilkan ${reportRows.length} RSVP.`;
}

function exportCsv() {
  if (!reportRows.length) {
    reportStatus.textContent = "Belum ada data RSVP untuk diunduh.";
    return;
  }

  const header = [
    "ID",
    "Recipient Name",
    "Attendee Name",
    "Attendance",
    "Guest Count",
    "Message",
    "Submitted At",
    "Updated At",
  ];

  const lines = [
    header.join(","),
    ...reportRows.map((row) =>
      [
        row.id,
        row.recipientName,
        row.attendeeName,
        row.attendance,
        row.guestCount,
        row.message || "",
        row.submittedAt || "",
        row.updatedAt || "",
      ]
        .map((value) => `"${String(value).replaceAll('"', '""')}"`)
        .join(",")
    ),
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "laporan-rsvp-wiskenly-ondris.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  authStatus.textContent = "Memverifikasi token...";
  adminToken = authForm.elements.token.value.trim();

  try {
    await fetchReport();
    sessionStorage.setItem(ADMIN_TOKEN_KEY, adminToken);
    setAuthenticatedState(true);
    authStatus.textContent = "";
  } catch (error) {
    authStatus.textContent = error.message;
    setAuthenticatedState(false);
  }
});

logoutButton.addEventListener("click", () => {
  sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  adminToken = "";
  setAuthenticatedState(false);
  closeEditForm();
});

refreshButton.addEventListener("click", () => {
  fetchReport(searchInput.value.trim()).catch((error) => {
    reportStatus.textContent = error.message;
  });
});

exportButton.addEventListener("click", exportCsv);

searchInput.addEventListener("input", () => {
  fetchReport(searchInput.value.trim()).catch((error) => {
    reportStatus.textContent = error.message;
  });
});

cancelEditButton.addEventListener("click", closeEditForm);

reportTableWrap.addEventListener("click", async (event) => {
  const editButton = event.target.closest("[data-edit-id]");
  if (editButton) {
    const row = reportRows.find((item) => String(item.id) === editButton.dataset.editId);
    if (row) {
      openEditForm(row);
    }
    return;
  }

  const deleteButton = event.target.closest("[data-delete-id]");
  if (!deleteButton) {
    return;
  }

  const row = reportRows.find((item) => String(item.id) === deleteButton.dataset.deleteId);
  if (!row) {
    return;
  }

  const isConfirmed = window.confirm(`Hapus RSVP dari ${row.attendeeName}?`);
  if (!isConfirmed) {
    return;
  }

  reportStatus.textContent = "Menghapus RSVP...";
  const response = await fetch(`/api/admin/rsvps/${row.id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    reportStatus.textContent = data.message || "Gagal menghapus RSVP.";
    return;
  }

  closeEditForm();
  await fetchReport(searchInput.value.trim());
});

editForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  editStatus.textContent = "Menyimpan perubahan...";

  const payload = {
    attendeeName: editForm.elements.attendeeName.value.trim(),
    attendance: editForm.elements.attendance.value,
    guestCount: Number(editForm.elements.guestCount.value),
    message: editForm.elements.message.value.trim(),
  };

  const response = await fetch(`/api/admin/rsvps/${editForm.elements.id.value}`, {
    method: "PUT",
    headers: {
      ...getAuthHeaders(),
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) {
    editStatus.textContent = data.message || "Gagal menyimpan perubahan RSVP.";
    return;
  }

  editStatus.textContent = data.message;
  await fetchReport(searchInput.value.trim());
  closeEditForm();
});

if (adminToken) {
  setAuthenticatedState(true);
  fetchReport().catch((error) => {
    setAuthenticatedState(false);
    authStatus.textContent = error.message;
  });
} else {
  setAuthenticatedState(false);
}
