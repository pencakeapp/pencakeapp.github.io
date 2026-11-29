import DownloadHandlers from "@/components/DownloadHandlers";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { DOWNLOAD_URLS, MAC_VERSION } from "@/lib/download";

// Redesigned Portuguese desktop download page — DownloadDesktopEn's layout
// with the legacy Portuguese copy (content/pt/download-desktop.json)
// reworded into natural Brazilian Portuguese in the app's informal "você"
// register, and the Portuguese desktop screenshot. The guide wording follows
// the desktop app's own pt-br notice (versão móvel → versão desktop), and
// the shortcut labels follow its pt-br strings (Visualizar em página
// inteira · Sair da página inteira · Pesquisa no artigo · Fechar
// localização · Fechar pré-visualização…). Section anchors keep their legacy
// Notion block ids (shared with the English page in the legacy export).

const PLATFORMS = [
  { key: "macos-x64", label: "macOS (Intel)" },
  { key: "macos-arm64", label: "macOS (Apple Silicon)" },
  { key: "windows-x64", label: "Windows" },
];

const FEATURES = [
  {
    emoji: "⚡",
    title: "Pré-visualização rápida",
    body: (
      <p>
        Durante a edição, veja na hora como fica a formatação com um atalho de
        teclado.
      </p>
    ),
  },
  {
    emoji: "🔍",
    title: "Pesquisa no artigo",
    body: (
      <>
        <p>Encontre facilmente o que procura dentro de um artigo.</p>
        <p>No modo de edição, também é possível localizar e substituir.</p>
      </>
    ),
  },
  {
    emoji: "🧭",
    title: "Pesquisa global melhorada",
    body: (
      <>
        <p>
          Pesquise rapidamente todo o conteúdo do app com um atalho de
          teclado.
        </p>
        <p>Vá direto ao ponto exato de cada resultado.</p>
      </>
    ),
  },
  {
    emoji: "📄",
    title: "Exportação",
    body: <p>Exporte como arquivo PDF ou DOCX.</p>,
  },
];

// Keyboard shortcuts. A string is rendered as keycaps (split on " + " and
// " ou "); { prose } is rendered as plain text.
const SHORTCUTS = [
  {
    id: "70a2d40349a243119753765c7c218b33",
    title: "Geral",
    rows: [
      {
        label: "Editar artigo",
        mac: { prose: "Dê um duplo clique onde quiser editar" },
        win: { prose: "Dê um duplo clique onde quiser editar" },
      },
      { label: "Pesquisa no artigo", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "Fechar pesquisa no artigo", mac: "Esc", win: "Esc" },
      { label: "Visualizar em página inteira", mac: "⌘ + \\", win: "Ctrl + \\" },
      { label: "Sair da página inteira", mac: "⌘ + \\", win: "Ctrl + \\" },
      {
        label: "Pesquisa global",
        mac: "⌘ + K ou ⌘ + P",
        win: "Ctrl + K ou Ctrl + P",
      },
    ],
  },
  {
    id: "83e48c29dfc64f419193e727b6d3593b",
    title: "Modo de edição",
    rows: [
      { label: "Salvar e sair", mac: "⌘ + S", win: "Ctrl + S" },
      { label: "Localizar", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "Fechar localização", mac: "Esc", win: "Esc" },
      { label: "Pré-visualização", mac: "⌘ + P", win: "Ctrl + P" },
      { label: "Fechar pré-visualização", mac: "⌘ + P ou Esc", win: "Ctrl + P ou Esc" },
      { label: "Negrito", mac: "⌘ + B", win: "Ctrl + B" },
      { label: "Itálico", mac: "⌘ + I", win: "Ctrl + I" },
      { label: "Sublinhado", mac: "⌘ + U", win: "Ctrl + U" },
      { label: "Tachado", mac: "⌘ + Shift + S", win: "Ctrl + Shift + S" },
      { label: "Destaque", mac: "⌘ + Shift + H", win: "Ctrl + Shift + H" },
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

export default function DownloadDesktopPt() {
  return (
    <>
      <TopNav home="/pt/" />

      <main>
        {/* ——— Title + download ——— */}
        <header className="pc-page-hero">
          <Kicker>Download</Kicker>
          <h1>PenCake para desktop</h1>
          <p className="pc-hero-sub">
            Escreva com um design minimalista também no computador. Aumente sua
            produtividade e sua criatividade.
          </p>
          <DownloadButtons anchorId="f402959fae914869855bb9dc4215b6ab" />
          <p className="pc-platforms">Versão {MAC_VERSION}</p>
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
                A versão desktop é um serviço para usuários Premium. (Na versão
                gratuita, você só pode experimentar recursos limitados.)
              </p>
            </div>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <p>
                A versão desktop atual é uma versão preliminar, não a
                definitiva, e alguns recursos ainda estão em desenvolvimento. À
                medida que o desenvolvimento avança, os recursos concluídos
                serão liberados aos poucos por meio de atualizações
                automáticas.
              </p>
            </div>
          </div>
        </header>

        {/* ——— Screenshot ——— */}
        <section className="pc-shots-band pc-dl-shot" aria-label="Captura de tela do PenCake para desktop">
          <img
            src="/assets/images/pencake_desktop_screenshot_pt.png"
            alt="PenCake para desktop: histórias, artigos e uma tela de escrita limpa"
            width="1268"
            height="968"
            decoding="async"
          />
        </section>

        {/* ——— Features ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Só no desktop</Kicker>
            <h2>O que muda em relação à versão móvel</h2>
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
        <section className="pc-part" aria-label="Guia de uso da versão desktop">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>Guia de uso da versão desktop</h2>
          </header>
          <div className="pc-prose">
            <p>
              A versão desktop do PenCake é um serviço para usuários Premium.
            </p>
            <p>Os usuários da versão gratuita têm estas limitações:</p>
            <ul>
              <li>Não é possível salvar artigos</li>
              <li>Não há sincronização automática</li>
            </ul>
            <p>Você pode comprar o Premium na versão móvel.</p>
            <p>
              Depois da compra, configure a sincronização nesta ordem: versão
              móvel → versão desktop. Assim, o Premium será ativado na versão
              desktop.
            </p>
            <p>
              Se você já usa a sincronização na versão móvel, basta
              configurá-la também na versão desktop.
            </p>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                ⚠️
              </span>
              <p>
                Atenção: configurar a sincronização de forma incorreta pode
                causar perda de dados. Se precisar de ajuda, envie um e-mail
                para{" "}
                <a href="mailto:pencake.app@gmail.com">pencake.app@gmail.com</a>
              </p>
            </div>
          </div>
        </section>

        {/* ——— Keyboard shortcuts ——— */}
        <section className="pc-part" aria-label="Atalhos de teclado">
          <header
            className="pc-part-head"
            id="bfca4b29d3034e53b13d9006e9ae627b"
          >
            <div className="pc-kicker-rule" />
            <h2>Atalhos de teclado</h2>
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
                        <span className="pc-visually-hidden">Ação</span>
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
        <section className="pc-part" aria-label="Registro de alterações">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>Registro de alterações</h2>
          </header>
          <nav className="pc-toc pc-dl-toc" aria-label="Notas da versão">
            <a href="/changelog/desktop/?lang=pt">
              <span className="pc-toc-emoji" aria-hidden="true">
                🚀
              </span>
              <span className="pc-toc-label">Registro de alterações para desktop</span>
              <span className="pc-toc-leader" />
              <span className="pc-toc-hint">→</span>
            </a>
          </nav>
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Comece a escrever no computador.</h2>
          <p className="pc-cta-sub">
            PenCake para desktop v{MAC_VERSION}, disponível para macOS e
            Windows.
          </p>
          <DownloadButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/desktop/" lang="pt" />

      <GoogleAnalytics />
      <DownloadHandlers />
    </>
  );
}
