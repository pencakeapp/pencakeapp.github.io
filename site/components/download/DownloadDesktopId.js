import DownloadHandlers from "@/components/DownloadHandlers";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { DOWNLOAD_URLS, MAC_VERSION } from "@/lib/download";

// Redesigned Indonesian desktop download page — DownloadDesktopEn's layout
// with the legacy Indonesian copy (content/id/download-desktop.json)
// reworded into natural Indonesian in the app's informal "kamu" register.
// The page says "aplikasi desktop", as the legacy page did, and "versi
// desktop" / "versi seluler" for the two versions ("seluler", as the home
// page's mobile download button says). The desktop app has no Indonesian UI
// yet (it falls back to English), so the shortcut labels are plain
// Indonesian verb phrases, reusing the mobile app's terms (Edit Tulisan ·
// Simpan dan keluar · Pratinjau · mode edit) and the legacy page's wording.
// Key names are the ones printed on Indonesian keyboards: Ctrl, Shift, Esc.
// No Indonesian screenshot exists, so the English one is shown, as the
// legacy page did. Section anchors keep their legacy Notion block ids
// (shared with the English page in the legacy export).

const PLATFORMS = [
  { key: "macos-x64", label: "macOS (Intel)" },
  { key: "macos-arm64", label: "macOS (Apple Silicon)" },
  { key: "windows-x64", label: "Windows" },
];

const FEATURES = [
  {
    emoji: "⚡",
    title: "Pratinjau cepat",
    body: (
      <p>
        Saat mengedit, lihat langsung hasil format tulisanmu dengan pintasan
        keyboard.
      </p>
    ),
  },
  {
    emoji: "🔍",
    title: "Pencarian dalam tulisan",
    body: (
      <>
        <p>Temukan dengan mudah apa yang kamu cari di dalam tulisan.</p>
        <p>Di mode edit, kamu juga bisa mencari dan mengganti teks.</p>
      </>
    ),
  },
  {
    emoji: "🧭",
    title: "Pencarian global yang lebih baik",
    body: (
      <>
        <p>Cari seluruh isi aplikasi dengan cepat lewat pintasan keyboard.</p>
        <p>Langsung menuju letak persis setiap hasil pencarian.</p>
      </>
    ),
  },
  {
    emoji: "📄",
    title: "Ekspor",
    body: <p>Ekspor sebagai file PDF atau DOCX.</p>,
  },
];

// Keyboard shortcuts. A string is rendered as keycaps (split on " + " and
// " atau "); { prose } is rendered as plain text.
const SHORTCUTS = [
  {
    id: "70a2d40349a243119753765c7c218b33",
    title: "Umum",
    rows: [
      {
        label: "Edit tulisan",
        mac: { prose: "Klik dua kali di bagian yang ingin kamu edit" },
        win: { prose: "Klik dua kali di bagian yang ingin kamu edit" },
      },
      { label: "Cari dalam tulisan", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "Tutup pencarian dalam tulisan", mac: "Esc", win: "Esc" },
      { label: "Tampilkan halaman penuh", mac: "⌘ + \\", win: "Ctrl + \\" },
      { label: "Keluar dari halaman penuh", mac: "⌘ + \\", win: "Ctrl + \\" },
      {
        label: "Cari di seluruh aplikasi",
        mac: "⌘ + K atau ⌘ + P",
        win: "Ctrl + K atau Ctrl + P",
      },
    ],
  },
  {
    id: "83e48c29dfc64f419193e727b6d3593b",
    title: "Mode edit",
    rows: [
      { label: "Simpan dan keluar", mac: "⌘ + S", win: "Ctrl + S" },
      { label: "Cari", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "Tutup pencarian", mac: "Esc", win: "Esc" },
      { label: "Lihat pratinjau", mac: "⌘ + P", win: "Ctrl + P" },
      { label: "Tutup pratinjau", mac: "⌘ + P atau Esc", win: "Ctrl + P atau Esc" },
      { label: "Tebalkan teks", mac: "⌘ + B", win: "Ctrl + B" },
      { label: "Miringkan teks", mac: "⌘ + I", win: "Ctrl + I" },
      { label: "Garis bawahi teks", mac: "⌘ + U", win: "Ctrl + U" },
      { label: "Coret teks", mac: "⌘ + Shift + S", win: "Ctrl + Shift + S" },
      { label: "Sorot teks", mac: "⌘ + Shift + H", win: "Ctrl + Shift + H" },
    ],
  },
];

function Keys({ v }) {
  if (typeof v !== "string") {
    return <span className="pc-kbd-prose">{v.prose}</span>;
  }
  return v.split(" atau ").map((group, i) => (
    <span className="pc-kbd-group" key={i}>
      {i > 0 && <span className="pc-kbd-sep">atau</span>}
      {group.split(" + ").map((key, j) => (
        <span key={j}>
          {j > 0 && <span className="pc-kbd-sep">+</span>}
          <kbd className="pc-kbd">{key}</kbd>
        </span>
      ))}
    </span>
  ));
}

function DownloadButtons({ anchorId }) {
  return (
    <div className="pc-actions pc-dl-actions" id={anchorId}>
      {PLATFORMS.map((p) => (
        <a
          className="pc-btn pc-btn-ghost pc-dl-btn"
          key={p.key}
          href={DOWNLOAD_URLS[p.key]}
          data-download={p.key}
        >
          <span className="pc-dl-glyph" aria-hidden="true">
            ↓
          </span>
          {p.label}
        </a>
      ))}
    </div>
  );
}

export default function DownloadDesktopId() {
  return (
    <>
      <TopNav home="/id/" />

      <main>
        {/* ——— Title + download ——— */}
        <header className="pc-page-hero">
          <Kicker>Unduh</Kicker>
          <h1>Aplikasi Desktop PenCake</h1>
          <p className="pc-hero-sub">
            Menulis dengan desain minimalis, juga di komputermu. Tingkatkan
            produktivitas dan kreativitasmu.
          </p>
          <DownloadButtons anchorId="f402959fae914869855bb9dc4215b6ab" />
          <p className="pc-platforms">Versi {MAC_VERSION}</p>
          <div className="pc-dl-notes">
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                <img
                  src="/assets/images/pencake_icon_40x40.png"
                  alt=""
                  width="18"
                  height="18"
                />
              </span>
              <p>
                Aplikasi desktop adalah layanan untuk pengguna Premium. (Di
                versi gratis, kamu hanya bisa mencoba fitur terbatas.)
              </p>
            </div>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <p>
                Aplikasi desktop saat ini adalah versi pratinjau, bukan versi
                final, dan beberapa fitur masih dalam pengembangan. Seiring
                berjalannya pengembangan, fitur yang sudah selesai akan dirilis
                secara bertahap melalui pembaruan otomatis.
              </p>
            </div>
          </div>
        </header>

        {/* ——— Screenshot ——— */}
        <section className="pc-shots-band pc-dl-shot" aria-label="Tangkapan layar aplikasi desktop PenCake">
          <img
            src="/assets/images/pencake_desktop_screenshot.png"
            alt="Aplikasi desktop PenCake — cerita, tulisan, dan tampilan menulis yang bersih"
            width="1268"
            height="968"
            decoding="async"
          />
        </section>

        {/* ——— Features ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Hanya di desktop</Kicker>
            <h2>Perbedaannya dengan aplikasi seluler</h2>
            <div className="pc-features pc-dl-features">
              {FEATURES.map((f) => (
                <div className="pc-feature" key={f.title}>
                  <div className="pc-feature-emoji" aria-hidden="true">
                    {f.emoji}
                  </div>
                  <h3>{f.title}</h3>
                  {f.body}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ——— User guide ——— */}
        <section className="pc-part" aria-label="Panduan penggunaan aplikasi desktop">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>Panduan penggunaan aplikasi desktop</h2>
          </header>
          <div className="pc-prose">
            <p>Aplikasi desktop PenCake adalah layanan untuk pengguna Premium.</p>
            <p>Di versi gratis, ada batasan berikut:</p>
            <ul>
              <li>Tidak bisa menyimpan tulisan</li>
              <li>Tidak ada sinkronisasi otomatis</li>
            </ul>
            <p>Kamu bisa membeli Premium di versi seluler.</p>
            <p>
              Setelah membeli, atur sinkronisasi dengan urutan ini: versi
              seluler → versi desktop. Dengan begitu, Premium akan aktif di
              versi desktop.
            </p>
            <p>
              Jika sudah memakai sinkronisasi di versi seluler, kamu cukup
              mengaturnya juga di versi desktop.
            </p>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                ⚠️
              </span>
              <p>
                Perhatian: pengaturan sinkronisasi yang salah bisa menyebabkan
                data hilang. Jika butuh bantuan, hubungi kami di{" "}
                <a href="mailto:pencake.app@gmail.com">pencake.app@gmail.com</a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ——— Keyboard shortcuts ——— */}
        <section className="pc-part" aria-label="Pintasan keyboard">
          <header
            className="pc-part-head"
            id="bfca4b29d3034e53b13d9006e9ae627b"
          >
            <div className="pc-kicker-rule" />
            <h2>Pintasan keyboard</h2>
          </header>
          <div className="pc-kbd-tables">
            {SHORTCUTS.map((group) => (
              <div className="pc-kbd-block" key={group.title}>
                <h3 className="pc-kbd-title" id={group.id}>
                  {group.title}
                </h3>
                <table className="pc-kbd-table">
                  <thead>
                    <tr>
                      <th scope="col">
                        <span className="pc-visually-hidden">Tindakan</span>
                      </th>
                      <th scope="col">macOS</th>
                      <th scope="col">Windows</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.rows.map((row) => (
                      <tr key={row.label}>
                        <td>{row.label}</td>
                        <td>
                          <Keys v={row.mac} />
                        </td>
                        <td>
                          <Keys v={row.win} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </section>

        {/* ——— Changelog ——— */}
        <section className="pc-part" aria-label="Catatan perubahan">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>Catatan perubahan</h2>
          </header>
          <nav className="pc-toc pc-dl-toc" aria-label="Catatan rilis">
            <a href="/changelog/desktop/?lang=id">
              <span className="pc-toc-emoji" aria-hidden="true">
                🚀
              </span>
              <span className="pc-toc-label">Catatan Perubahan Desktop</span>
              <span className="pc-toc-leader" />
              <span className="pc-toc-hint">→</span>
            </a>
          </nav>
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Mulai menulis di meja kerjamu.</h2>
          <p className="pc-cta-sub">
            Aplikasi Desktop PenCake v{MAC_VERSION} untuk macOS dan Windows.
          </p>
          <DownloadButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/desktop/" lang="id" />

      <GoogleAnalytics />
      <DownloadHandlers />
    </>
  );
}
