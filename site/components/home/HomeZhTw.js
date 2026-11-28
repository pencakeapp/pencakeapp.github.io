import GoogleAnalytics from "@/components/GoogleAnalytics";
import MobileDownloadRedirect from "@/components/MobileDownloadRedirect";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import { phrases } from "@/lib/phrases";

// Redesigned Traditional Chinese (Taiwan) landing page — HomeEn/Ko/Ja's
// layout with copy written for Taiwan readers (leaning on the Korean page's
// phrasing, not a word-for-word translation). Headings and short lines only
// wrap at punctuation, spaces and <wbr> phrase boundaries (home.css:
// :lang(zh-TW) keep-all); copy strings mark those boundaries with "|"
// (lib/phrases.js), and a no-break space (\u00a0) holds a Latin word or a
// number to the Chinese next to it inside a phrase.

// 항목마다 .webp 와 .jpg 가 짝으로 존재한다 — 둘 다 `npm run screenshots`
// (scripts/make-screenshots.sh) 가 만든다. 짝이 어긋나지 않도록 확장자는
// 여기에 적지 않는다.
// TODO: 대만 번체 스크린샷이 준비될 때까지 영어판(screenshot_N)을 복사한
// 임시 이미지다. Figma 원본을 레포 루트의 temp/zh-tw/ 에 두고 site/ 에서
// `npm run screenshots -- -l zh-tw -i ../temp/zh-tw --install` 을 실행하면
// 같은 이름에 덮어쓴다. (-i 로 언어별 폴더를 지정해야 한다 — 기본 입력
// 폴더 temp/ 에는 다른 언어 원본이 있어 번호가 겹치면 스크립트가 멈춘다.)
const SCREENSHOTS = [
  { base: "/assets/images/appstore/screenshot_1_zh-tw", alt: "PenCake App：極簡的日記列表" },
  { base: "/assets/images/appstore/screenshot_2_zh-tw", alt: "PenCake App：以優美明體寫下的日記" },
  { base: "/assets/images/appstore/screenshot_3_zh-tw", alt: "PenCake App：附上照片的旅行日記" },
  { base: "/assets/images/appstore/screenshot_4_zh-tw", alt: "PenCake App：不受打擾的寫作畫面" },
  { base: "/assets/images/appstore/screenshot_5_zh-tw", alt: "PenCake App：幫你整理思緒的故事列表" },
  { base: "/assets/images/appstore/screenshot_6_zh-tw", alt: "PenCake App：在不同裝置之間同步" },
  { base: "/assets/images/appstore/screenshot_7_zh-tw", alt: "PenCake App：隨心情挑選的主題" },
  { base: "/assets/images/appstore/screenshot_8_zh-tw", alt: "PenCake App：手寫風格的字體" },
];

const FEATURES = [
  {
    emoji: "🌿",
    title: "極簡，卻強大",
    body: "簡潔、|低調而精緻的|介面，|為專注與創意|騰出空間。",
  },
  {
    emoji: "🖋️",
    title: "下筆流暢",
    body: "打開|就能寫，|操作直覺。|即使寫成長篇，|也不會變慢。",
  },
  {
    emoji: "📚",
    title: "用「故事」整理",
    body: "把相關的文章|收進同一個「故事」，|井然有序。|從日記本、|閱讀記錄，|到正在寫的小說。",
  },
  {
    emoji: "☁️",
    title: "隨時隨地，|想寫就寫",
    body: "iOS、Android、macOS、Windows，|所有裝置|順暢同步。|靈感在哪裡出現，|就在哪裡|接著寫。",
  },
  {
    emoji: "🔒",
    title: "安心書寫",
    body: "自動儲存、|版本記錄、|從垃圾桶還原，|還有 Face\u00a0ID / Touch\u00a0ID\u00a0鎖定。|你寫下的文字，|只屬於你。",
  },
  {
    emoji: "📖",
    title: "從日記到小說",
    body: "Markdown、|即時字數統計、|插入圖片、|預覽。|無論日記、|部落格、|網路小說|還是同人創作，|都很合適。",
  },
];

// Real App Store reviews — the same six-card master set as the other
// redesigned homes (identical excerpt boundaries). The Taiwan one runs
// verbatim; the others are translated into Traditional Chinese from the
// store originals. Reviewer nicknames are deliberately left out: these are
// quoted without the writers' consent, so cards carry the storefront
// country, date, and stars instead. Date lines follow the app's zh-TW entry
// format without a time of day (reviews carry no time data — no fake
// timestamps).
const REVIEWS = [
  {
    title: "美麗、極簡，|讓人專注",
    date: "2024年1月18日星期四",
    body: "在找到這個 App 之前，我找過、也下載試用過好幾款寫作 App。其他 App 大多在功能和外觀上變得越來越臃腫，PenCake 卻專注於文字與書寫本身的美，讓人有餘裕單純地專心寫作。在如今這個各種 App 都想方設法搶奪注意力的時代，它讓人終於能好好喘口氣，難得又美好。100% 推薦。",
    source: "美國",
    stars: 5,
  },
  {
    title: "多年來|一直愛用",
    date: "2026年7月10日星期五",
    body: "我已經愛用將近七年了，這幾年買了高級版，和電腦同步使用。試過各式各樣的 App，但這個 App 一直是我心中的第一名。簡單又美麗的設計，總讓我很想寫點什麼。當然，拿來當筆記 App 也非常好用。如果之後的更新能加入自由調整故事內文章順序的功能，我會很開心。",
    source: "日本",
    stars: 5,
  },
  {
    title: "非常好的體驗！",
    date: "2026年3月23日星期一",
    body: "因為版面簡潔又好看，操作很簡單，所以我很快就養成了寫作的習慣，常常會想打開這個app。我已經想要寫作很久了但每次都太懶，這個app寫起來很有成就感。",
    source: "台灣",
    stars: 5,
  },
  {
    title: "很棒",
    date: "2025年2月6日星期四",
    body: "我很喜歡介面簡潔的 App。這款非常漂亮，看起來那麼簡單，功能卻很多。選單設計得很用心，瀏覽筆記的方式和讓操作更快速的滑動手勢都非常好用。字體很美，有風格又實用。另一個優點是可以一次買斷、永久使用。花這個錢很值得。",
    source: "巴西",
    stars: 5,
  },
  {
    title: "Wunderbar!",
    date: "2022年10月15日星期六",
    body: "我一直在找一款設計簡潔、功能實用卻不過度繁雜的 App，終於在這裡找到了。這款 App 專注得恰到好處，它的簡單本身就很美。太棒了！",
    source: "德國",
    stars: 5,
  },
  {
    title: "最棒的 App",
    date: "2026年7月25日星期六",
    body: (
      <>
        真的<span className="pc-zh-punct">……</span>我從剛上架就一直用到現在。這也是我還未成年時，第一次花錢買的 App。完全不後悔。是寫作救了我，到現在寫作也依然是我的興趣。真的很謝謝你們做出這樣的 App。
      </>
    ),
    source: "韓國",
    stars: 5,
  },
];

const RESOURCES = [
  { emoji: "❓", label: "常見問題", href: "/zh-tw/faq/", hint: "→" },
  { emoji: "👩🏻‍💻", label: "設定文字格式|（Markdown 指南）", href: "/zh-tw/guide/markdown/", hint: "→" },
  { emoji: "🛡️", label: "隱私權政策", href: "/zh-tw/privacy/", hint: "→" },
  { emoji: "📩", label: "聯絡|我們", href: "mailto:pencake.app@gmail.com", hint: "pencake.app@gmail.com" },
];

function Stars({ n }) {
  return (
    <span className="pc-stars" aria-label={`${n} 顆星（滿分 5 顆星）`}>
      {"★".repeat(n)}
      {"☆".repeat(5 - n)}
    </span>
  );
}

function DownloadButtons() {
  return (
    <>
      <div className="pc-actions">
        {/* data attribute, not an id: this block is rendered twice
            (hero + closing CTA), and MobileDownloadRedirect has to reach
            both of them. */}
        <a className="pc-btn pc-btn-primary" data-download-mobile href="/zh-tw/download/mobile/">
          下載行動版 App
        </a>
        <a className="pc-btn pc-btn-ghost" href="/zh-tw/download/desktop/">
          下載 PC 版
        </a>
      </div>
      <p className="pc-platforms">iOS · Android · macOS · Windows</p>
    </>
  );
}

export default function HomeZhTw() {
  return (
    <>
      <main>
        {/* ——— Hero ——— */}
        <header className="pc-hero">
          <div className="pc-wordmark pc-rise">
            PenCake<span className="pc-cursor">|</span>
          </div>
          <h1 className="pc-rise pc-rise-2">
            能專心寫作的<wbr />極簡空間
          </h1>
          <p className="pc-hero-sub pc-rise pc-rise-3">
            {phrases("今天的日記、|寫到一半的小說，|還有|一直藏在心裡的話。")}
            <br />
            {/* U+2060 word joiners glue the dash to both neighbours, so a
                narrow screen can't strand "——" at the start of a line. */}
            {phrases("自\u00a02018\u00a0年起，|全球累計下載\u00a0280\u00a0萬次的|簡約寫作\u00a0App\u2060")}
            <span className="pc-zh-punct">——</span>
            {"\u2060"}PenCake。
          </p>
          <div className="pc-rise pc-rise-4">
            <DownloadButtons />
          </div>
        </header>

        {/* ——— Screenshots ——— */}
        <section className="pc-shots-band" aria-label="PenCake App 截圖">
          <div className="pc-shots">
            {SCREENSHOTS.map((shot, i) => (
              <figure className="pc-shot" key={shot.base}>
                <picture>
                  <source srcSet={`${shot.base}.webp`} type="image/webp" />
                  <img
                    src={`${shot.base}.jpg`}
                    alt={shot.alt}
                    width="828"
                    height="1534"
                    loading={i < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </picture>
              </figure>
            ))}
          </div>
          <p className="pc-shots-hint">左右滑動瀏覽 →</p>
        </section>

        {/* ——— Why PenCake ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>為什麼選擇 PenCake</Kicker>
            <h2>
              給初次提筆的人，<wbr />也給長年寫作的人。
            </h2>
            <p className="pc-lead">
              {phrases(
                "畫面上|沒有多餘的東西，|讓你只專注於|眼前的文字。|優美的字體、|舒適的行距，|下筆時，|就像在寫|一本真正的書。"
              )}
            </p>
            <div className="pc-features">
              {FEATURES.map((f) => (
                <div className="pc-feature" key={f.title}>
                  <div className="pc-feature-emoji" aria-hidden="true">
                    {f.emoji}
                  </div>
                  <h3>{phrases(f.title)}</h3>
                  <p>{phrases(f.body)}</p>
                </div>
              ))}
            </div>
            <p className="pc-finenote">
              {phrases(
                "自動同步、PC\u00a0版、主題與字體等|部分功能，|需升級至高級版|才能使用。" +
                  "|Markdown\u00a0目前支援|粗體、斜體、底線、刪除線、螢光筆、標題與分隔線。"
              )}
            </p>
          </div>
        </section>

        {/* ——— Reviews ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>大家的來信</Kicker>
            <h2>親愛的 PenCake：</h2>
            <p className="pc-rating">
              <Stars n={5} /> {phrases("來自世界各地、|用心寫下的評論")}
            </p>
            <div className="pc-reviews">
              {REVIEWS.map((r) => (
                <article className="pc-review" key={r.date}>
                  <h3>{phrases(r.title)}</h3>
                  <div className="pc-review-date">{r.date}</div>
                  <p>{r.body}</p>
                  <div className="pc-review-meta">
                    <span className="pc-review-author">{r.source}</span>
                    <Stars n={r.stars} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>你的故事，<wbr />從這裡開始。</h2>
          <p className="pc-cta-sub">免費下載，<wbr />馬上開始寫作。</p>
          <DownloadButtons />
        </section>

        {/* ——— Learn more ——— */}
        <section className="pc-section">
          <div className="pc-container">
            <Kicker>了解更多</Kicker>
            <nav className="pc-toc" aria-label="指南與政策">
              {RESOURCES.map((r) => (
                <a href={r.href} key={r.label}>
                  <span className="pc-toc-emoji" aria-hidden="true">
                    {r.emoji}
                  </span>
                  <span className="pc-toc-label">{phrases(r.label)}</span>
                  <span className="pc-toc-leader" />
                  <span className="pc-toc-hint">{r.hint}</span>
                </a>
              ))}
            </nav>
          </div>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/" lang="zh-tw" />

      <GoogleAnalytics />
      <MobileDownloadRedirect lang="zh-tw" />
    </>
  );
}
