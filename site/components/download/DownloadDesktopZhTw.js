import DownloadHandlers from "@/components/DownloadHandlers";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { DOWNLOAD_URLS, MAC_VERSION } from "@/lib/download";

// Redesigned Traditional Chinese (Taiwan) desktop download page —
// DownloadDesktopEn/Ko/Ja's layout with the legacy zh-TW copy
// (content/zh-tw/download-desktop.json) reworded into natural Taiwan
// Mandarin, and the Taiwan desktop screenshot. Shortcut labels follow the
// desktop app's zh-Hant strings (以全頁查看・退出全頁・關閉預覽…), except
// the app's 雙擊 (Mainland usage) — Taiwan says 按兩下 for a double-click. Section
// anchors keep their legacy Notion block ids (shared with the English page
// in the legacy export).

const PLATFORMS = [
  { key: "macos-x64", label: "macOS (Intel)" },
  { key: "macos-arm64", label: "macOS (Apple Silicon)" },
  { key: "windows-x64", label: "Windows" },
];

const FEATURES = [
  {
    emoji: "⚡",
    title: "快速預覽",
    body: (
      <p>
        編輯時，<wbr />按下快速鍵，<wbr />就能立即查看<wbr />套用格式後的樣子。
      </p>
    ),
  },
  {
    emoji: "🔍",
    title: "在文章中搜尋",
    body: (
      <>
        <p>在文章中<wbr />輕鬆找到<wbr />需要的資訊。</p>
        <p>在編輯模式下，<wbr />還能使用<wbr />尋找與取代。</p>
      </>
    ),
  },
  {
    emoji: "🧭",
    title: "更便利的全域搜尋",
    body: (
      <>
        <p>透過快速鍵，<wbr />迅速搜尋&nbsp;App&nbsp;中的<wbr />所有內容。</p>
        <p>還能直接跳到<wbr />搜尋結果的<wbr />確切位置。</p>
      </>
    ),
  },
  {
    emoji: "📄",
    title: "匯出功能",
    body: <p>可以匯出為 PDF 與 DOCX 格式。</p>,
  },
];

// Keyboard shortcuts. A string is rendered as keycaps (split on " + " and
// " 或 "); { prose } is rendered as plain text.
const SHORTCUTS = [
  {
    id: "70a2d40349a243119753765c7c218b33",
    title: "一般",
    rows: [
      {
        label: "編輯文章",
        mac: { prose: "在想編輯的位置按兩下" },
        win: { prose: "在想編輯的位置按兩下" },
      },
      { label: "在文章中搜尋", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "結束文章中搜尋", mac: "Esc", win: "Esc" },
      { label: "以全頁查看", mac: "⌘ + \\", win: "Ctrl + \\" },
      { label: "退出全頁", mac: "⌘ + \\", win: "Ctrl + \\" },
      {
        label: "全域搜尋",
        mac: "⌘ + K 或 ⌘ + P",
        win: "Ctrl + K 或 Ctrl + P",
      },
    ],
  },
  {
    id: "83e48c29dfc64f419193e727b6d3593b",
    title: "編輯模式",
    rows: [
      { label: "儲存並退出", mac: "⌘ + S", win: "Ctrl + S" },
      { label: "尋找", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "結束尋找", mac: "Esc", win: "Esc" },
      { label: "預覽", mac: "⌘ + P", win: "Ctrl + P" },
      { label: "關閉預覽", mac: "⌘ + P 或 Esc", win: "Ctrl + P 或 Esc" },
      { label: "粗體", mac: "⌘ + B", win: "Ctrl + B" },
      { label: "斜體", mac: "⌘ + I", win: "Ctrl + I" },
      { label: "底線", mac: "⌘ + U", win: "Ctrl + U" },
      { label: "刪除線", mac: "⌘ + Shift + S", win: "Ctrl + Shift + S" },
      { label: "螢光筆", mac: "⌘ + Shift + H", win: "Ctrl + Shift + H" },
    ],
  },
];

function Keys({ v }) {
  if (typeof v !== "string") {
    return <span className="pc-kbd-prose">{v.prose}</span>;
  }
  return v.split(" 或 ").map((group, i) => (
    <span className="pc-kbd-group" key={i}>
      {i > 0 && <span className="pc-kbd-sep">或</span>}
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

export default function DownloadDesktopZhTw() {
  return (
    <>
      <TopNav home="/zh-tw/" />

      <main>
        {/* ——— Title + download ——— */}
        <header className="pc-page-hero">
          <Kicker>下載</Kicker>
          <h1>PenCake PC&nbsp;版</h1>
          <p className="pc-hero-sub">
            在電腦上，<wbr />也能在極簡的畫面裡<wbr />專心寫作，<wbr />寫起來更順手。
          </p>
          <DownloadButtons anchorId="f402959fae914869855bb9dc4215b6ab" />
          <p className="pc-platforms">版本 {MAC_VERSION}</p>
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
                PC 版是提供給高級版使用者的服務。（免費使用者僅能試用。）
              </p>
            </div>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <p>
                目前的 PC 版是預覽版，並非正式版，部分功能仍在開發中。開發完成的功能，會透過自動更新陸續提供。
              </p>
            </div>
          </div>
        </header>

        {/* ——— Screenshot ——— */}
        <section className="pc-shots-band pc-dl-shot" aria-label="PenCake PC 版截圖">
          <img
            src="/assets/images/pencake_desktop_screenshot_zhtw.png"
            alt="PenCake PC 版：故事列表與簡潔的寫作畫面"
            width="1268"
            height="968"
            decoding="async"
          />
        </section>

        {/* ——— Features ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>PC 版獨有</Kicker>
            <h2>和行動版<wbr />不一樣的地方</h2>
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
        <section className="pc-part" aria-label="PC 版使用說明">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>PC&nbsp;版使用說明</h2>
          </header>
          <div className="pc-prose">
            <p>PenCake PC 版是提供給高級版使用者的服務。</p>
            <p>免費使用者無法使用以下功能：</p>
            <ul>
              <li>儲存文章</li>
              <li>自動同步</li>
            </ul>
            <p>高級版可以在行動版中購買。</p>
            <p>
              購買後，依照行動版 → PC 版的順序設定同步，PC 版就會啟用高級版。
            </p>
            <p>
              如果你已經在行動版中使用同步功能，只要再到 PC 版設定同步即可。
            </p>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                ⚠️
              </span>
              <p>
                注意：同步設定錯誤可能會導致資料被刪除。如需協助，請寄信至以下地址與我們聯絡。{" "}
                <a href="mailto:pencake.app@gmail.com">pencake.app@gmail.com</a>
              </p>
            </div>
          </div>
        </section>

        {/* ——— Keyboard shortcuts ——— */}
        <section className="pc-part" aria-label="鍵盤快速鍵">
          <header
            className="pc-part-head"
            id="bfca4b29d3034e53b13d9006e9ae627b"
          >
            <div className="pc-kicker-rule" />
            <h2>鍵盤快速鍵</h2>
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
                        <span className="pc-visually-hidden">操作</span>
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
        <section className="pc-part" aria-label="更新記錄">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>更新記錄</h2>
          </header>
          <nav className="pc-toc pc-dl-toc" aria-label="更新記錄">
            <a href="/changelog/desktop/?lang=zh-hant">
              <span className="pc-toc-emoji" aria-hidden="true">
                🚀
              </span>
              <span className="pc-toc-label">PC&nbsp;版<wbr />更新記錄</span>
              <span className="pc-toc-leader" />
              <span className="pc-toc-hint">→</span>
            </a>
          </nav>
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>在電腦上，<wbr />接著寫下去。</h2>
          <p className="pc-cta-sub">
            支援&nbsp;macOS&nbsp;與&nbsp;Windows&nbsp;的 PenCake PC&nbsp;版 v{MAC_VERSION}。
          </p>
          <DownloadButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/desktop/" lang="zh-tw" />

      <GoogleAnalytics />
      <DownloadHandlers />
    </>
  );
}
