import DownloadHandlers from "@/components/DownloadHandlers";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { DOWNLOAD_URLS, MAC_VERSION } from "@/lib/download";

// Redesigned French desktop download page — DownloadDesktopEn's layout with
// the legacy French copy (content/fr/download-desktop.json) reworded into
// natural French in the app's informal "tu" register. The page says
// "version ordinateur", as the mobile app and the home page do. The desktop
// app has no French UI yet (it falls back to English), so the shortcut
// labels are plain French action names, reusing the mobile app's terms
// (Modifier l’écrit · Enregistrer et quitter · Rechercher · Aperçu) and the
// legacy page's wording. No French screenshot exists, so the English one is
// shown, as the legacy page did. French typography: a no-break space
// (&nbsp;) before ":" in JSX text. Section anchors keep their legacy Notion
// block ids (shared with the English page in the legacy export).

const PLATFORMS = [
  { key: "macos-x64", label: "macOS (Intel)" },
  { key: "macos-arm64", label: "macOS (Apple Silicon)" },
  { key: "windows-x64", label: "Windows" },
];

const FEATURES = [
  {
    emoji: "⚡",
    title: "Aperçu rapide",
    body: (
      <p>
        Pendant l’édition, un raccourci clavier te montre instantanément le
        rendu de ta mise en forme.
      </p>
    ),
  },
  {
    emoji: "🔍",
    title: "Recherche dans l’écrit",
    body: (
      <>
        <p>Trouve facilement ce que tu cherches dans un écrit.</p>
        <p>En mode édition, tu peux aussi rechercher et remplacer.</p>
      </>
    ),
  },
  {
    emoji: "🧭",
    title: "Recherche globale améliorée",
    body: (
      <>
        <p>
          Cherche rapidement dans tout le contenu de l’appli avec un raccourci
          clavier.
        </p>
        <p>Va directement à l’endroit exact de chaque résultat.</p>
      </>
    ),
  },
  {
    emoji: "📄",
    title: "Exportation",
    body: <p>Exporte au format PDF ou DOCX.</p>,
  },
];

// Keyboard shortcuts. A string is rendered as keycaps (split on " + " and
// " ou "); { prose } is rendered as plain text.
const SHORTCUTS = [
  {
    id: "70a2d40349a243119753765c7c218b33",
    title: "Général",
    rows: [
      {
        label: "Modifier l’écrit",
        mac: { prose: "Double-clique à l’endroit que tu veux modifier" },
        win: { prose: "Double-clique à l’endroit que tu veux modifier" },
      },
      { label: "Rechercher dans l’écrit", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "Fermer la recherche dans l’écrit", mac: "Échap", win: "Échap" },
      { label: "Afficher en pleine page", mac: "⌘ + \\", win: "Ctrl + \\" },
      { label: "Quitter le mode pleine page", mac: "⌘ + \\", win: "Ctrl + \\" },
      {
        label: "Rechercher dans toute l’appli",
        mac: "⌘ + K ou ⌘ + P",
        win: "Ctrl + K ou Ctrl + P",
      },
    ],
  },
  {
    id: "83e48c29dfc64f419193e727b6d3593b",
    title: "Mode édition",
    rows: [
      { label: "Enregistrer et quitter", mac: "⌘ + S", win: "Ctrl + S" },
      { label: "Rechercher", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "Fermer la recherche", mac: "Échap", win: "Échap" },
      { label: "Aperçu", mac: "⌘ + P", win: "Ctrl + P" },
      { label: "Quitter l’aperçu", mac: "⌘ + P ou Échap", win: "Ctrl + P ou Échap" },
      { label: "Gras", mac: "⌘ + B", win: "Ctrl + B" },
      { label: "Italique", mac: "⌘ + I", win: "Ctrl + I" },
      { label: "Souligné", mac: "⌘ + U", win: "Ctrl + U" },
      { label: "Barré", mac: "⌘ + Maj + S", win: "Ctrl + Maj + S" },
      { label: "Surligné", mac: "⌘ + Maj + H", win: "Ctrl + Maj + H" },
    ],
  },
];

function Keys({ v }) {
  if (typeof v !== "string") {
    return <span className="pc-kbd-prose">{v.prose}</span>;
  }
  return v.split(" ou ").map((group, i) => (
    <span className="pc-kbd-group" key={i}>
      {i > 0 && <span className="pc-kbd-sep">ou</span>}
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

export default function DownloadDesktopFr() {
  return (
    <>
      <TopNav home="/fr/" />

      <main>
        {/* ——— Title + download ——— */}
        <header className="pc-page-hero">
          <Kicker>Téléchargement</Kicker>
          <h1>PenCake pour ordinateur</h1>
          <p className="pc-hero-sub">
            Écris dans une interface minimaliste, même sur ton ordinateur.
            Gagne en productivité et en créativité.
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
                La version ordinateur est un service proposé aux utilisateurs
                Premium. (Dans la version gratuite, tu ne peux essayer qu’un
                nombre limité de fonctionnalités.)
              </p>
            </div>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <p>
                La version ordinateur actuelle est une version préliminaire, pas
                la version définitive, et certaines fonctionnalités sont encore
                en cours de développement. Au fil du développement, les
                fonctionnalités terminées arriveront progressivement avec les
                mises à jour automatiques.
              </p>
            </div>
          </div>
        </header>

        {/* ——— Screenshot ——— */}
        <section className="pc-shots-band pc-dl-shot" aria-label="Capture d’écran de PenCake pour ordinateur">
          <img
            src="/assets/images/pencake_desktop_screenshot.png"
            alt="PenCake pour ordinateur — des histoires, des écrits et un espace d’écriture épuré"
            width="1268"
            height="968"
            decoding="async"
          />
        </section>

        {/* ——— Features ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Uniquement sur ordinateur</Kicker>
            <h2>Les différences avec la version mobile</h2>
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
        <section className="pc-part" aria-label="Guide d’utilisation de la version ordinateur">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>Guide d’utilisation de la version ordinateur</h2>
          </header>
          <div className="pc-prose">
            <p>
              La version ordinateur de PenCake est un service proposé aux
              utilisateurs Premium.
            </p>
            <p>La version gratuite comporte les limitations suivantes&nbsp;:</p>
            <ul>
              <li>Impossible d’enregistrer des écrits</li>
              <li>Pas de synchronisation automatique</li>
            </ul>
            <p>Tu peux acheter Premium depuis la version mobile.</p>
            <p>
              Après l’achat, configure la synchronisation dans cet
              ordre&nbsp;: version mobile → version ordinateur. Premium sera
              alors activé dans la version ordinateur.
            </p>
            <p>
              Si tu utilises déjà la synchronisation dans la version mobile, il
              te suffit de la configurer aussi dans la version ordinateur.
            </p>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                ⚠️
              </span>
              <p>
                Attention&nbsp;: une mauvaise configuration de la
                synchronisation peut entraîner une perte de données. Si tu as
                besoin d’aide, écris-nous à{" "}
                <a href="mailto:pencake.app@gmail.com">pencake.app@gmail.com</a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ——— Keyboard shortcuts ——— */}
        <section className="pc-part" aria-label="Raccourcis clavier">
          <header
            className="pc-part-head"
            id="bfca4b29d3034e53b13d9006e9ae627b"
          >
            <div className="pc-kicker-rule" />
            <h2>Raccourcis clavier</h2>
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
                        <span className="pc-visually-hidden">Action</span>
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
        <section className="pc-part" aria-label="Journal des modifications">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>Journal des modifications</h2>
          </header>
          <nav className="pc-toc pc-dl-toc" aria-label="Notes de version">
            <a href="/changelog/desktop/?lang=fr">
              <span className="pc-toc-emoji" aria-hidden="true">
                🚀
              </span>
              <span className="pc-toc-label">Journal des modifications (ordinateur)</span>
              <span className="pc-toc-leader" />
              <span className="pc-toc-hint">→</span>
            </a>
          </nav>
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Commence à écrire sur ton ordinateur.</h2>
          <p className="pc-cta-sub">
            PenCake pour ordinateur v{MAC_VERSION}, disponible pour macOS et
            Windows.
          </p>
          <DownloadButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/desktop/" lang="fr" />

      <GoogleAnalytics />
      <DownloadHandlers />
    </>
  );
}
