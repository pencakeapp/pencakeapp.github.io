import DownloadHandlers from "@/components/DownloadHandlers";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { DOWNLOAD_URLS, MAC_VERSION } from "@/lib/download";

// Redesigned Simplified Chinese (Mainland China) desktop download page —
// DownloadDesktopEn/Ko/Ja/ZhTw's layout with the legacy zh-CN copy
// (content/zh-cn/download-desktop.json) reworded into natural Mainland
// Chinese, and the Mainland desktop screenshot. Shortcut labels follow the
// desktop app's zh-Hans strings (以全页查看・退出全页・关闭查找・关闭预览・
// 突出显示…). Section anchors keep their legacy Notion block ids (shared with
// the English page in the legacy export).

const PLATFORMS = [
  { key: "macos-x64", label: "macOS (Intel)" },
  { key: "macos-arm64", label: "macOS (Apple Silicon)" },
  { key: "windows-x64", label: "Windows" },
];

const FEATURES = [
  {
    emoji: "⚡",
    title: "快速预览",
    body: (
      <p>
        编辑时，<wbr />按下快捷键，<wbr />就能立即查看<wbr />应用格式后的效果。
      </p>
    ),
  },
  {
    emoji: "🔍",
    title: "文章中搜索",
    body: (
      <>
        <p>在文章中<wbr />轻松找到<wbr />需要的信息。</p>
        <p>在编辑模式下，<wbr />还能使用<wbr />查找与替换。</p>
      </>
    ),
  },
  {
    emoji: "🧭",
    title: "更便捷的全局搜索",
    body: (
      <>
        <p>通过快捷键，<wbr />快速搜索&nbsp;App&nbsp;中的<wbr />所有内容。</p>
        <p>还能直接跳转到<wbr />搜索结果的<wbr />确切位置。</p>
      </>
    ),
  },
  {
    emoji: "📄",
    title: "导出功能",
    body: <p>可以导出为 PDF 和 DOCX 格式。</p>,
  },
];

// Keyboard shortcuts. A string is rendered as keycaps (split on " + " and
// " 或 "); { prose } is rendered as plain text.
const SHORTCUTS = [
  {
    id: "70a2d40349a243119753765c7c218b33",
    title: "通用",
    rows: [
      {
        label: "编辑文章",
        mac: { prose: "在想编辑的位置双击" },
        win: { prose: "在想编辑的位置双击" },
      },
      { label: "文章中搜索", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "关闭文章中搜索", mac: "Esc", win: "Esc" },
      { label: "以全页查看", mac: "⌘ + \\", win: "Ctrl + \\" },
      { label: "退出全页", mac: "⌘ + \\", win: "Ctrl + \\" },
      {
        label: "全局搜索",
        mac: "⌘ + K 或 ⌘ + P",
        win: "Ctrl + K 或 Ctrl + P",
      },
    ],
  },
  {
    id: "83e48c29dfc64f419193e727b6d3593b",
    title: "编辑模式",
    rows: [
      { label: "保存并退出", mac: "⌘ + S", win: "Ctrl + S" },
      { label: "查找", mac: "⌘ + F", win: "Ctrl + F" },
      { label: "关闭查找", mac: "Esc", win: "Esc" },
      { label: "预览", mac: "⌘ + P", win: "Ctrl + P" },
      { label: "关闭预览", mac: "⌘ + P 或 Esc", win: "Ctrl + P 或 Esc" },
      { label: "粗体", mac: "⌘ + B", win: "Ctrl + B" },
      { label: "斜体", mac: "⌘ + I", win: "Ctrl + I" },
      { label: "下划线", mac: "⌘ + U", win: "Ctrl + U" },
      { label: "删除线", mac: "⌘ + Shift + S", win: "Ctrl + Shift + S" },
      { label: "突出显示", mac: "⌘ + Shift + H", win: "Ctrl + Shift + H" },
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

export default function DownloadDesktopZhCn() {
  return (
    <>
      <TopNav home="/zh-cn/" />

      <main>
        {/* ——— Title + download ——— */}
        <header className="pc-page-hero">
          <Kicker>下载</Kicker>
          <h1>PenCake PC&nbsp;版</h1>
          <p className="pc-hero-sub">
            在电脑上，<wbr />也能在极简的界面中<wbr />专心写作，<wbr />写起来更顺手。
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
                PC 版是面向高级版用户的服务。（免费用户仅可试用。）
              </p>
            </div>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <p>
                目前的 PC 版是预览版，并非正式版，部分功能仍在开发中。开发完成的功能，会通过自动更新陆续推出。
              </p>
            </div>
          </div>
        </header>

        {/* ——— Screenshot ——— */}
        <section className="pc-shots-band pc-dl-shot" aria-label="PenCake PC 版截图">
          <img
            src="/assets/images/pencake_desktop_screenshot_zhcn.png"
            alt="PenCake PC 版：故事列表与简洁的写作界面"
            width="1268"
            height="968"
            decoding="async"
          />
        </section>

        {/* ——— Features ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>PC 版独有</Kicker>
            <h2>和移动版<wbr />不一样的地方</h2>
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
        <section className="pc-part" aria-label="PC 版使用说明">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>PC&nbsp;版使用说明</h2>
          </header>
          <div className="pc-prose">
            <p>PenCake PC 版是面向高级版用户的服务。</p>
            <p>免费用户无法使用以下功能：</p>
            <ul>
              <li>保存文章</li>
              <li>自动同步</li>
            </ul>
            <p>高级版可以在移动版中购买。</p>
            <p>
              购买后，按照移动版 → PC 版的顺序设置同步，PC 版就会启用高级版。
            </p>
            <p>
              如果你已经在移动版中使用同步功能，只需要再在 PC 版中设置同步即可。
            </p>
            <div className="pc-note">
              <span className="pc-note-emoji" aria-hidden="true">
                ⚠️
              </span>
              <p>
                注意：同步设置错误可能会导致数据被删除。如需帮助，请发邮件到以下地址联系我们。{" "}
                <a href="mailto:pencake.app@gmail.com">pencake.app@gmail.com</a>
              </p>
            </div>
          </div>
        </section>

        {/* ——— Keyboard shortcuts ——— */}
        <section className="pc-part" aria-label="键盘快捷键">
          <header
            className="pc-part-head"
            id="bfca4b29d3034e53b13d9006e9ae627b"
          >
            <div className="pc-kicker-rule" />
            <h2>键盘快捷键</h2>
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
        <section className="pc-part" aria-label="更新记录">
          <header className="pc-part-head">
            <div className="pc-kicker-rule" />
            <h2>更新记录</h2>
          </header>
          <nav className="pc-toc pc-dl-toc" aria-label="更新记录">
            <a href="/changelog/desktop/?lang=zh-hans">
              <span className="pc-toc-emoji" aria-hidden="true">
                🚀
              </span>
              <span className="pc-toc-label">PC&nbsp;版<wbr />更新记录</span>
              <span className="pc-toc-leader" />
              <span className="pc-toc-hint">→</span>
            </a>
          </nav>
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>在电脑上，<wbr />接着写下去。</h2>
          <p className="pc-cta-sub">
            支持&nbsp;macOS&nbsp;与&nbsp;Windows&nbsp;的 PenCake PC&nbsp;版 v{MAC_VERSION}。
          </p>
          <DownloadButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/desktop/" lang="zh-cn" />

      <GoogleAnalytics />
      <DownloadHandlers />
    </>
  );
}
