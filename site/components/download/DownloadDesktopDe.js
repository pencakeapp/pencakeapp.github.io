import DownloadHandlers from "@/components/DownloadHandlers";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { DOWNLOAD_URLS, MAC_VERSION } from "@/lib/download";

// Redesigned German desktop download page — DownloadDesktopEn's layout with
// the legacy German copy (content/de/download-desktop.json) reworded into
// natural German in the app's informal "du" register, and the German desktop
// screenshot. The page says "Desktop-App", as the legacy page did, and
// "Desktop-Version" where the app's own term fits. The desktop app has no
// German UI yet (it falls back to English), so the shortcut labels are plain
// German verb phrases, reusing the mobile app's terms (Eintrag bearbeiten ·
// Speichern und beenden · Vorschau) and the legacy page's wording; the
// formatting rows follow Apple's German shortcut docs ("fett formatieren",
// "unterstreichen"). Key names are the ones printed on German keyboards:
// Strg, Umschalt, Esc. Section anchors keep their legacy Notion block ids
// (shared with the English page in the legacy export).

const PLATFORMS = [
  { key: "macos-x64", label: "macOS (Intel)" },
  { key: "macos-arm64", label: "macOS (Apple Silicon)" },
  { key: "windows-x64", label: "Windows" },
];

const FEATURES = [
  {
    emoji: "⚡",
    title: "Schnellvorschau",
    body: (
      <p>
        Sieh dir beim Bearbeiten per Tastenkombination sofort an, wie deine
        Formatierung aussieht.
      </p>
    ),
  },
  {
    emoji: "🔍",
    title: "Suche im Eintrag",
    body: (
      <>
        <p>Finde ganz einfach, was du in einem Eintrag suchst.</p>
        <p>Im Bearbeitungsmodus kannst du außerdem suchen und ersetzen.</p>
      </>
    ),
  },
  {
    emoji: "🧭",
    title: "Verbesserte globale Suche",
    body: (
      <>
        <p>
          Durchsuche mit einer Tastenkombination schnell alle Inhalte der App.
        </p>
        <p>Spring direkt zur genauen Fundstelle.</p>
      </>
    ),
  },
  {
    emoji: "📄",
    title: "Exportfunktion",
    body: <p>Exportiere deine Inhalte als PDF- oder DOCX-Datei.</p>,
  },
];

// Keyboard shortcuts. A string is rendered as keycaps (split on " + " and
// " oder "); { prose } is rendered as plain text.
const SHORTCUTS = [
  {
    id: "70a2d40349a243119753765c7c218b33",
    title: "Allgemein",
    rows: [
      {
        label: "Eintrag bearbeiten",
        mac: { prose: "Klicke doppelt auf die Stelle, die du bearbeiten möchtest" },
        win: { prose: "Klicke doppelt auf die Stelle, die du bearbeiten möchtest" },
      },
      { label: "Im Eintrag suchen", mac: "⌘ + F", win: "Strg + F" },
      { label: "Suche im Eintrag beenden", mac: "Esc", win: "Esc" },
      { label: "Als ganze Seite anzeigen", mac: "⌘ + \\", win: "Strg + \\" },
      { label: "Ansicht als ganze Seite beenden", mac: "⌘ + \\", win: "Strg + \\" },
      {
        label: "In der ganzen App suchen",
        mac: "⌘ + K oder ⌘ + P",
        win: "Strg + K oder Strg + P",
      },
    ],
  },
  {
    id: "83e48c29dfc64f419193e727b6d3593b",
    title: "Bearbeitungsmodus",
    rows: [
      { label: "Speichern und beenden", mac: "⌘ + S", win: "Strg + S" },
      { label: "Suchen", mac: "⌘ + F", win: "Strg + F" },
      { label: "Suche beenden", mac: "Esc", win: "Esc" },
      { label: "Vorschau anzeigen", mac: "⌘ + P", win: "Strg + P" },
      { label: "Vorschau beenden", mac: "⌘ + P oder Esc", win: "Strg + P oder Esc" },
      { label: "Fett formatieren", mac: "⌘ + B", win: "Strg + B" },
      { label: "Kursiv formatieren", mac: "⌘ + I", win: "Strg + I" },
      { label: "Unter\u00adstreichen", mac: "⌘ + U", win: "Strg + U" },
      { label: "Durch\u00adstreichen", mac: "⌘ + Umschalt + S", win: "Strg + Umschalt + S" },
      { label: "Hervorheben", mac: "⌘ + Umschalt + H", win: "Strg + Umschalt + H" },
    ],
  },
];

function Keys({ v }) {
  if (typeof v !== "string") {
    return <span className="pc-kbd-prose">{v.prose}</span>;
  }
  return v.split(" oder ").map((group, i) => (
    <span className="pc-kbd-group" key={i}>
      {i > 0 && <span className="pc-kbd-sep">oder</span>}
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

export default function DownloadDesktopDe() {
  return (
    <>
      <TopNav home="/de/" />

      <main>
        {/* ——— Title + download ——— */}
        <header className="pc-page-hero">
          <Kicker>Download</Kicker>
          <h1>PenCake Desktop-App</h1>
          <p className="pc-hero-sub">
            Minimalistisch schreiben – jetzt auch am Computer.
            Steigere deine Produktivität und Kreativität.
          </p>
          <DownloadButtons anchorId="f402959fae914869855bb9dc4215b6ab" />
          <p className="pc-platforms">Version {MAC_VERSION}</p>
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
                Die Desktop-App steht allen zur Verfügung, die Premium nutzen.
                (In der kostenlosen Version kannst du nur einige Funktionen
                ausprobieren.)
              </p>
            </div>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <p>
                Die aktuelle Desktop-App ist eine Vorabversion, nicht die
                endgültige Version, und einige Funktionen sind noch in
                Entwicklung. Im Laufe der Entwicklung kommen fertige Funktionen
                nach und nach über automatische Updates hinzu.
              </p>
            </div>
          </div>
        </header>

        {/* ——— Screenshot ——— */}
        <section className="pc-shots-band pc-dl-shot" aria-label="Screenshot der PenCake Desktop-App">
          <img
            src="/assets/images/pencake_desktop_screenshot_de.png"
            alt="PenCake Desktop-App – Geschichten, Einträge und eine aufgeräumte Schreibansicht"
            width="1268"
            height="968"
            decoding="async"
          />
        </section>

        {/* ——— Features ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Nur in der Desktop-App</Kicker>
            <h2>Unterschiede zur mobilen App</h2>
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
        <section className="pc-part" aria-label="Anleitung für die Desktop-App">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>Anleitung für die Desktop-App</h2>
          </header>
          <div className="pc-prose">
            <p>
              Die Desktop-App von PenCake steht allen zur Verfügung, die
              Premium nutzen.
            </p>
            <p>In der kostenlosen Version gelten diese Einschränkungen:</p>
            <ul>
              <li>Kein Speichern von Einträgen</li>
              <li>Keine automatische Synchronisierung</li>
            </ul>
            <p>Premium kannst du in der mobilen Version kaufen.</p>
            <p>
              Richte nach dem Kauf die Synchronisierung in dieser Reihenfolge
              ein: mobile Version → Desktop-Version. So wird Premium in der
              Desktop-Version aktiviert.
            </p>
            <p>
              Wenn du die Synchronisierung in der mobilen Version schon nutzt,
              musst du sie nur noch zusätzlich in der Desktop-Version
              einrichten.
            </p>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                ⚠️
              </span>
              <p>
                Achtung: Eine falsch eingerichtete Synchronisierung kann zu
                Datenverlust führen. Wenn du Hilfe brauchst, schreib uns an{" "}
                <a href="mailto:pencake.app@gmail.com">pencake.app@gmail.com</a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ——— Keyboard shortcuts ——— */}
        <section className="pc-part" aria-label="Tastenkombinationen">
          <header
            className="pc-part-head"
            id="bfca4b29d3034e53b13d9006e9ae627b"
          >
            <div className="pc-kicker-rule" />
            <h2>Tastenkombinationen</h2>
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
                        <span className="pc-visually-hidden">Aktion</span>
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
        <section className="pc-part" aria-label="Änderungsprotokoll">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>Änderungsprotokoll</h2>
          </header>
          <nav className="pc-toc pc-dl-toc" aria-label="Versionshinweise">
            <a href="/changelog/desktop/?lang=de">
              <span className="pc-toc-emoji" aria-hidden="true">
                🚀
              </span>
              <span className="pc-toc-label">Desktop-Änderungsprotokoll</span>
              <span className="pc-toc-leader" />
              <span className="pc-toc-hint">→</span>
            </a>
          </nav>
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Schreib los – an deinem Schreibtisch.</h2>
          <p className="pc-cta-sub">
            PenCake Desktop-App v{MAC_VERSION} für macOS und Windows.
          </p>
          <DownloadButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/desktop/" lang="de" />

      <GoogleAnalytics />
      <DownloadHandlers />
    </>
  );
}
