import GoogleAnalytics from "@/components/GoogleAnalytics";
import MobileDownloadRedirect from "@/components/MobileDownloadRedirect";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import { phrases } from "@/lib/phrases";

// Redesigned Simplified Chinese (Mainland China) landing page — the same
// layout and copy as HomeZhTw, rewritten for Mainland readers (Mainland
// vocabulary and “” quotes, not a character conversion). Headings and short
// lines only wrap at punctuation, spaces and <wbr> phrase boundaries
// (home.css: :lang(zh-CN) keep-all); copy strings mark those boundaries with
// "|" (lib/phrases.js), and a no-break space (\u00a0) holds a Latin
// word or a number to the Chinese next to it inside a phrase.

// 항목마다 .webp 와 .jpg 가 짝으로 존재한다 — 둘 다 `npm run screenshots`
// (scripts/make-screenshots.sh) 가 만든다. 짝이 어긋나지 않도록 확장자는
// 여기에 적지 않는다.
// TODO: 간체 중국어 스크린샷이 준비될 때까지 영어판(screenshot_N)을 복사한
// 임시 이미지다. Figma 원본을 레포 루트의 temp/zh-cn/ 에 두고 site/ 에서
// `npm run screenshots -- -l zh-cn -i ../temp/zh-cn --install` 을 실행하면
// 같은 이름에 덮어쓴다. (-i 로 언어별 폴더를 지정해야 한다 — 기본 입력
// 폴더 temp/ 에는 다른 언어 원본이 있어 번호가 겹치면 스크립트가 멈춘다.)
const SCREENSHOTS = [
  { base: "/assets/images/appstore/screenshot_1_zh-cn", alt: "PenCake App：极简的日记列表" },
  { base: "/assets/images/appstore/screenshot_2_zh-cn", alt: "PenCake App：以优美宋体写下的日记" },
  { base: "/assets/images/appstore/screenshot_3_zh-cn", alt: "PenCake App：附上照片的旅行日记" },
  { base: "/assets/images/appstore/screenshot_4_zh-cn", alt: "PenCake App：不受打扰的写作界面" },
  { base: "/assets/images/appstore/screenshot_5_zh-cn", alt: "PenCake App：帮你整理思绪的故事列表" },
  { base: "/assets/images/appstore/screenshot_6_zh-cn", alt: "PenCake App：在不同设备之间同步" },
  { base: "/assets/images/appstore/screenshot_7_zh-cn", alt: "PenCake App：随心情挑选的主题" },
  { base: "/assets/images/appstore/screenshot_8_zh-cn", alt: "PenCake App：手写风格的字体" },
];

const FEATURES = [
  {
    emoji: "🌿",
    title: "极简，却强大",
    body: "简洁、|低调而精致的|界面，|为专注与创意|腾出空间。",
  },
  {
    emoji: "🖋️",
    title: "下笔流畅",
    body: "打开|就能写，|操作直观。|即使写成长篇，|也不会变慢。",
  },
  {
    emoji: "📚",
    title: "用“故事”整理",
    body: "把相关的文章|收进同一个“故事”，|井井有条。|从日记本、|读书笔记，|到正在写的小说。",
  },
  {
    emoji: "☁️",
    title: "随时随地，|想写就写",
    body: "iOS、Android、macOS、Windows，|所有设备|顺畅同步。|灵感在哪里出现，|就在哪里|接着写。",
  },
  {
    emoji: "🔒",
    title: "安心写作",
    body: "自动保存、|版本历史记录、|从回收站恢复，|还有面容\u00a0ID / 触控\u00a0ID\u00a0锁定。|你写下的文字，|只属于你。",
  },
  {
    emoji: "📖",
    title: "从日记到小说",
    body: "Markdown、|实时字数统计、|插入图片、|预览。|无论日记、|博客、|网络小说|还是同人创作，|都很合适。",
  },
];

// Real App Store reviews — the same master set as the other redesigned
// homes (identical excerpt boundaries), except the Taiwan card: on the
// Mainland page its slot goes to a Mainland review (cn-02 in the master
// set, excerpted to its first sentence; the dropped request — image export
// — has since shipped). That one runs verbatim; the others are translated
// into Simplified Chinese from the store originals. Reviewer nicknames are
// deliberately left out: these are quoted without the writers' consent, so
// cards carry the storefront country, date, and stars instead. Date lines
// follow the app's zh-CN entry format without a time of day (reviews carry
// no time data — no fake timestamps).
const REVIEWS = [
  {
    title: "美丽、极简，|让人专注",
    date: "2024年1月18日星期四",
    body: "在找到这个 App 之前，我找过、也下载试用过好几款写作 App。其他 App 大多在功能和外观上变得越来越臃肿，PenCake 却专注于文字与写作本身的美，让人可以心无旁骛地写作。在如今这个各种 App 都想方设法抢夺注意力的时代，它让人终于能好好喘口气，难得又美好。100% 推荐。",
    source: "美国",
    stars: 5,
  },
  {
    title: "多年来|一直在用",
    date: "2026年7月10日星期五",
    body: "我已经用了将近七年，这几年买了高级版，和电脑同步使用。试过各种各样的 App，但这个 App 一直是我心中的第一名。简洁又美丽的设计，总让我很想写点什么。当然，拿来当笔记 App 也非常好用。如果之后的更新能加入自由调整故事内文章顺序的功能，我会很开心。",
    source: "日本",
    stars: 5,
  },
  {
    title: "非常美丽舒适的|码字软件",
    date: "2023年9月21日星期四",
    body: "在上面写字非常愉悦，不知不觉就会写很多，排版太美了，常常自我欣赏起来。",
    source: "中国",
    stars: 5,
  },
  {
    title: "很棒",
    date: "2025年2月6日星期四",
    body: "我很喜欢界面简洁的 App。这款非常漂亮，看起来那么简单，功能却很多。菜单设计得很用心，浏览笔记的方式和让操作更快的滑动手势都非常好用。字体很美，有风格又实用。另一个优点是可以一次买断、永久使用。花这个钱很值。",
    source: "巴西",
    stars: 5,
  },
  {
    title: "Wunderbar!",
    date: "2022年10月15日星期六",
    body: "我一直在找一款设计简洁、功能实用却不过于繁杂的 App，终于在这里找到了。这款 App 专注得恰到好处，它的简单本身就很美。太棒了！",
    source: "德国",
    stars: 5,
  },
  {
    title: "最棒的 App",
    date: "2026年7月25日星期六",
    body: (
      <>
        真的<span className="pc-zh-punct">……</span>我从刚上架就一直用到现在。这也是我还未成年时，第一次花钱买的 App。完全不后悔。是写作救了我，到现在写作依然是我的爱好。真的很感谢你们做出这样的 App。
      </>
    ),
    source: "韩国",
    stars: 5,
  },
];

const RESOURCES = [
  { emoji: "❓", label: "常见问题", href: "/zh-cn/faq/", hint: "→" },
  { emoji: "👩🏻‍💻", label: "设置文本格式|（Markdown 指南）", href: "/zh-cn/guide/markdown/", hint: "→" },
  { emoji: "🛡️", label: "隐私政策", href: "/zh-cn/privacy/", hint: "→" },
  { emoji: "📩", label: "联系|我们", href: "mailto:pencake.app@gmail.com", hint: "pencake.app@gmail.com" },
];

// Wraps the Mainland quotes “” in phrases() output in a span (className:
// pc-zh-punct in serif text, pc-zh-punct-sans in sans text) so they render
// full-width — see home.css. Strings without quotes come back unchanged.
function quotes(nodes, className) {
  return nodes.flatMap((node, i) =>
    typeof node !== "string"
      ? [node]
      : node
          .split(/([“”])/)
          .filter(Boolean)
          .map((seg, j) =>
            seg === "“" || seg === "”" ? (
              <span className={className} key={`q${i}-${j}`}>
                {seg}
              </span>
            ) : (
              seg
            ),
          ),
  );
}

function Stars({ n }) {
  return (
    <span className="pc-stars" aria-label={`${n} 颗星（满分 5 颗星）`}>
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
        <a className="pc-btn pc-btn-primary" data-download-mobile href="/zh-cn/download/mobile/">
          下载移动版 App
        </a>
        <a className="pc-btn pc-btn-ghost" href="/zh-cn/download/desktop/">
          下载 PC 版
        </a>
      </div>
      <p className="pc-platforms">iOS · Android · macOS · Windows</p>
    </>
  );
}

export default function HomeZhCn() {
  return (
    <>
      <main>
        {/* ——— Hero ——— */}
        <header className="pc-hero">
          <div className="pc-wordmark pc-rise">
            PenCake<span className="pc-cursor">|</span>
          </div>
          <h1 className="pc-rise pc-rise-2">
            能专心写作的<wbr />极简空间
          </h1>
          <p className="pc-hero-sub pc-rise pc-rise-3">
            {phrases("今天的日记、|写到一半的小说，|还有|一直藏在心里的话。")}
            <br />
            {/* U+2060 word joiners glue the dash to both neighbours, so a
                narrow screen can't strand "——" at the start of a line. */}
            {phrases("自\u00a02018\u00a0年起，|全球累计下载\u00a0280\u00a0万次的|简约写作\u00a0App\u2060")}
            <span className="pc-zh-punct">——</span>
            {"\u2060"}PenCake。
          </p>
          <div className="pc-rise pc-rise-4">
            <DownloadButtons />
          </div>
        </header>

        {/* ——— Screenshots ——— */}
        <section className="pc-shots-band" aria-label="PenCake App 截图">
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
          <p className="pc-shots-hint">左右滑动浏览 →</p>
        </section>

        {/* ——— Why PenCake ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>为什么选择 PenCake</Kicker>
            <h2>
              给初次提笔的人，<wbr />也给长年写作的人。
            </h2>
            <p className="pc-lead">
              {phrases(
                "界面上|没有多余的东西，|让你只专注于|眼前的文字。|优美的字体、|舒适的行距，|下笔时，|就像在写|一本真正的书。"
              )}
            </p>
            <div className="pc-features">
              {FEATURES.map((f) => (
                <div className="pc-feature" key={f.title}>
                  <div className="pc-feature-emoji" aria-hidden="true">
                    {f.emoji}
                  </div>
                  <h3>{quotes(phrases(f.title), "pc-zh-punct")}</h3>
                  <p>{quotes(phrases(f.body), "pc-zh-punct-sans")}</p>
                </div>
              ))}
            </div>
            <p className="pc-finenote">
              {phrases(
                "自动同步、PC\u00a0版、主题与字体等|部分功能，|需升级至高级版|才能使用。" +
                  "|Markdown\u00a0目前支持|粗体、斜体、下划线、删除线、突出显示、标题与分割线。"
              )}
            </p>
          </div>
        </section>

        {/* ——— Reviews ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>大家的来信</Kicker>
            <h2>亲爱的 PenCake：</h2>
            <p className="pc-rating">
              <Stars n={5} /> {phrases("来自世界各地、|用心写下的评论")}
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
          <h2>你的故事，<wbr />从这里开始。</h2>
          <p className="pc-cta-sub">免费下载，<wbr />马上开始写作。</p>
          <DownloadButtons />
        </section>

        {/* ——— Learn more ——— */}
        <section className="pc-section">
          <div className="pc-container">
            <Kicker>了解更多</Kicker>
            <nav className="pc-toc" aria-label="指南与政策">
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
      <Footer path="/" lang="zh-cn" />

      <GoogleAnalytics />
      <MobileDownloadRedirect lang="zh-cn" />
    </>
  );
}
