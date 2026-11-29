import DownloadHandlers from "@/components/DownloadHandlers";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { DOWNLOAD_URLS, MAC_VERSION } from "@/lib/download";

// Redesigned Spanish desktop download page — DownloadDesktopEn's layout with
// the legacy Spanish copy (content/es/download-desktop.json) reworded into
// natural, neutral Latin American Spanish in the app's tú register, and the
// Spanish desktop screenshot. Shortcut labels follow the desktop app's es
// strings (Ver en página completa · Salir de página completa · Búsqueda en
// el artículo · Cerrar búsqueda · Cerrar vista previa…). Section anchors keep
// their legacy Notion block ids (shared with the English page in the legacy
// export).

const PLATFORMS = [
  { key: "macos-x64", label: "macOS (Intel)" },
  { key: "macos-arm64", label: "macOS (Apple Silicon)" },
  { key: "windows-x64", label: "Windows" },
];

const FEATURES = [
  {
    emoji: "⚡",
    title: "Vista previa rápida",
    body: (
      <p>
        Mientras editas, puedes ver al instante cómo queda el formato con un
        atajo de teclado.
      </p>
    ),
  },
  {
    emoji: "🔍",
    title: "Búsqueda en el artículo",
    body: (
      <>
        <p>Encuentra fácilmente lo que buscas dentro de un artículo.</p>
        <p>En el modo de edición también puedes buscar y reemplazar.</p>
      </>
    ),
  },
  {
    emoji: "🧭",
    title: "Búsqueda global mejorada",
    body: (
      <>
        <p>
          Busca rápidamente en todo el contenido de la aplicación con un atajo
          de teclado.
        </p>
        <p>Salta directamente al lugar exacto de cada resultado.</p>
      </>
    ),
  },
  {
    emoji: "📄",
    title: "Exportación",
    body: <p>Exporta en formato PDF o DOCX.</p>,
  },
];

// Keyboard shortcuts. A string is rendered as keycaps (split on " + " and
// " o "); { prose } is rendered as plain text.
const SHORTCUTS = [
  {
    id: "70a2d40349a243119753765c7c218b33",
    title: "General",
    rows: [
      {
        label: "Editar artículo",
        mac: { prose: "Haz doble clic donde quieras editar" },
        win: { prose: "Haz doble clic donde quieras editar" },
      },
      { label: "Búsqueda en el artículo", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "Cerrar búsqueda en el artículo", mac: "Esc", win: "Esc" },
      { label: "Ver en página completa", mac: "⌘ + \\", win: "Ctrl + \\" },
      { label: "Salir de página completa", mac: "⌘ + \\", win: "Ctrl + \\" },
      {
        label: "Búsqueda global",
        mac: "⌘ + K o ⌘ + P",
        win: "Ctrl + K o Ctrl + P",
      },
    ],
  },
  {
    id: "83e48c29dfc64f419193e727b6d3593b",
    title: "Modo de edición",
    rows: [
      { label: "Guardar y salir", mac: "⌘ + S", win: "Ctrl + S" },
      { label: "Buscar", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "Cerrar búsqueda", mac: "Esc", win: "Esc" },
      { label: "Vista previa", mac: "⌘ + P", win: "Ctrl + P" },
      { label: "Cerrar vista previa", mac: "⌘ + P o Esc", win: "Ctrl + P o Esc" },
      { label: "Negrita", mac: "⌘ + B", win: "Ctrl + B" },
      { label: "Cursiva", mac: "⌘ + I", win: "Ctrl + I" },
      { label: "Subrayado", mac: "⌘ + U", win: "Ctrl + U" },
      { label: "Tachado", mac: "⌘ + Shift + S", win: "Ctrl + Shift + S" },
      { label: "Resaltado", mac: "⌘ + Shift + H", win: "Ctrl + Shift + H" },
    ],
  },
];

function Keys({ v }) {
  if (typeof v !== "string") {
    return <span className="pc-kbd-prose">{v.prose}</span>;
  }
  return v.split(" o ").map((group, i) => (
    <span className="pc-kbd-group" key={i}>
      {i > 0 && <span className="pc-kbd-sep">o</span>}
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

export default function DownloadDesktopEs() {
  return (
    <>
      <TopNav home="/es/" />

      <main>
        {/* ——— Title + download ——— */}
        <header className="pc-page-hero">
          <Kicker>Descarga</Kicker>
          <h1>PenCake para escritorio</h1>
          <p className="pc-hero-sub">
            Escribe con un diseño minimalista también en tu PC o Mac. Mejora tu
            productividad y tu creatividad.
          </p>
          <DownloadButtons anchorId="f402959fae914869855bb9dc4215b6ab" />
          <p className="pc-platforms">Versión {MAC_VERSION}</p>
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
                La versión de escritorio es un servicio para usuarios Prémium.
                (Con la versión gratuita solo puedes probar funciones
                limitadas.)
              </p>
            </div>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <p>
                La versión de escritorio actual es una versión preliminar, no la
                definitiva, y algunas funciones aún están en desarrollo. A
                medida que avance el desarrollo, las funciones terminadas irán
                llegando poco a poco con las actualizaciones automáticas.
              </p>
            </div>
          </div>
        </header>

        {/* ——— Screenshot ——— */}
        <section className="pc-shots-band pc-dl-shot" aria-label="Captura de pantalla de PenCake para escritorio">
          <img
            src="/assets/images/pencake_desktop_screenshot_es.png"
            alt="PenCake para escritorio: historias, artículos y una vista de escritura despejada"
            width="1268"
            height="968"
            decoding="async"
          />
        </section>

        {/* ——— Features ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Solo en escritorio</Kicker>
            <h2>En qué se diferencia de la versión móvil</h2>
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
        <section className="pc-part" aria-label="Guía de uso de la versión de escritorio">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>Guía de uso de la versión de escritorio</h2>
          </header>
          <div className="pc-prose">
            <p>
              La versión de escritorio de PenCake es un servicio para usuarios
              Prémium.
            </p>
            <p>Los usuarios de la versión gratuita tienen estas limitaciones:</p>
            <ul>
              <li>No se pueden guardar artículos</li>
              <li>No hay sincronización automática</li>
            </ul>
            <p>Puedes comprar Prémium en la versión móvil.</p>
            <p>
              Después de la compra, configura la sincronización en este orden:
              versión móvil → versión de escritorio. Así se activará Prémium en
              la versión de escritorio.
            </p>
            <p>
              Si ya usas la sincronización en la versión móvil, solo tienes que
              configurarla también en la versión de escritorio.
            </p>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                ⚠️
              </span>
              <p>
                Atención: si configuras mal la sincronización, podrías perder
                datos. Si necesitas ayuda, escríbenos a:{" "}
                <a href="mailto:pencake.app@gmail.com">pencake.app@gmail.com</a>
              </p>
            </div>
          </div>
        </section>

        {/* ——— Keyboard shortcuts ——— */}
        <section className="pc-part" aria-label="Atajos de teclado">
          <header
            className="pc-part-head"
            id="bfca4b29d3034e53b13d9006e9ae627b"
          >
            <div className="pc-kicker-rule" />
            <h2>Atajos de teclado</h2>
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
                        <span className="pc-visually-hidden">Acción</span>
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
        <section className="pc-part" aria-label="Registro de cambios">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>Registro de cambios</h2>
          </header>
          <nav className="pc-toc pc-dl-toc" aria-label="Notas de la versión">
            <a href="/changelog/desktop/?lang=es">
              <span className="pc-toc-emoji" aria-hidden="true">
                🚀
              </span>
              <span className="pc-toc-label">Registro de cambios de escritorio</span>
              <span className="pc-toc-leader" />
              <span className="pc-toc-hint">→</span>
            </a>
          </nav>
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Empieza a escribir en tu escritorio.</h2>
          <p className="pc-cta-sub">
            PenCake para escritorio v{MAC_VERSION}, disponible para macOS y
            Windows.
          </p>
          <DownloadButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/desktop/" lang="es" />

      <GoogleAnalytics />
      <DownloadHandlers />
    </>
  );
}
