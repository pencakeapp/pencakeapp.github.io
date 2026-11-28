import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Traditional Chinese (Taiwan) Markdown guide — GuideMarkdownEn/
// Ko/Ja's layout with the legacy zh-TW copy (content/zh-tw/guide-markdown.json)
// reworded into natural Taiwan Mandarin. The examples follow the Korean
// guide: two Chinese lines per style, the second ("在飄雪的夜裡") showing a
// marker mid-phrase, in place of the legacy page's English sample lines.
// Sections keep their legacy Notion block ids so #deep-links keep working.

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
}

function Demo({ src, out, labels = false }) {
  return (
    <figure className={"pc-md-demo" + (out ? "" : " pc-md-demo-solo")}>
      <div className="pc-md-side pc-md-src">
        {labels && <div className="pc-md-side-label">這樣寫</div>}
        <pre>{src}</pre>
      </div>
      {out && (
        <>
          <div className="pc-md-arrow" aria-hidden="true">
            ‣
          </div>
          <div className="pc-md-side">
            {labels && <div className="pc-md-side-label">就會變成</div>}
            <div className="pc-md-render">{out}</div>
          </div>
        </>
      )}
    </figure>
  );
}

const PARTS = [
  {
    id: "72d7ac90ddcb479e8ec751bdfd061a08",
    numeral: "I",
    title: "文字樣式",
    sample: "**粗體**",
  },
  {
    id: "b30dcc9373184bdd972abcd5bf6b6fca",
    numeral: "II",
    title: "標題",
    sample: "# 標題",
  },
  {
    id: "8f7f89db55f3408ba812079779f0b311",
    numeral: "III",
    title: "分隔線",
    sample: "-----",
  },
];

function PartHead({ part }) {
  return (
    <header className="pc-part-head" id={part.id}>
      <div className="pc-kicker-rule" />
      <h2>
        <span className="pc-part-num">{part.numeral}</span> · {part.title}
      </h2>
    </header>
  );
}

export default function GuideMarkdownZhTw() {
  return (
    <>
      <TopNav home="/zh-tw/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>指南</Kicker>
          <h1>設定文字格式</h1>
          <p className="pc-hero-sub">
            PenCake&nbsp;使用 <a href="https://zh.wikipedia.org/zh-tw/Markdown">Markdown</a> 設定文字格式。
            <wbr />Markdown&nbsp;是一種<wbr />用符號<wbr />為純文字<wbr />加上格式的語言，<wbr />能讓你<wbr />快速又輕鬆地<wbr />設定格式。
          </p>
          <div className="pc-note pc-md-intro-note">
            <span className="pc-note-emoji" aria-hidden="true">
              💡
            </span>
            <p>
              為了讓格式編輯更靈活、更直覺，PenCake 對一般常用的 Markdown 語法做了部分調整。因此，下列語法僅適用於 PenCake。
            </p>
          </div>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-md-contents">
          <nav className="pc-toc" aria-label="指南目錄">
            {PARTS.map((p) => (
              <a href={`#${p.id}`} key={p.id}>
                <span className="pc-md-toc-num">{p.numeral}</span>
                <span className="pc-toc-label">{p.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-md-toc-hint">{p.sample}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* ——— I. 文字樣式 ——— */}
        <section className="pc-part" aria-label="文字樣式">
          <PartHead part={PARTS[0]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub" id="152ad014846746a0a92f1a9a6932cbf2">
              粗體
            </h3>
            <Demo
              labels
              src={
                <>
                  這是<S>**</S>粗體字<S>**</S>。{"\n"}在<S>**</S>飄雪<S>**</S>的夜裡
                </>
              }
              out={
                <>
                  <p>
                    這是<strong>粗體字</strong>。
                  </p>
                  <p>
                    在<strong>飄雪</strong>的夜裡
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="a36ce11e6aeb4e3fad83b342042783cd">
              斜體
            </h3>
            <Demo
              src={
                <>
                  這是<S>//</S>斜體字<S>//</S>。{"\n"}在<S>//</S>飄雪<S>//</S>的夜裡
                </>
              }
              out={
                <>
                  <p>
                    這是<em>斜體字</em>。
                  </p>
                  <p>
                    在<em>飄雪</em>的夜裡
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="dee6faaed4b940d19d310e56a88bdb31">
              粗體與斜體
            </h3>
            <Demo
              src={
                <>
                  這是<S>{"//**"}</S>粗斜體<S>{"**//"}</S>的文字。{"\n"}這段文字<S>{"**//"}</S>非常重要<S>{"**//"}</S>。{"\n"}在<S>{"**//"}</S>飄雪<S>{"//**"}</S>的夜裡
                </>
              }
              out={
                <>
                  <p>
                    這是
                    <strong>
                      <em>粗斜體</em>
                    </strong>
                    的文字。
                  </p>
                  <p>
                    這段文字
                    <strong>
                      <em>非常重要</em>
                    </strong>
                    。
                  </p>
                  <p>
                    在
                    <strong>
                      <em>飄雪</em>
                    </strong>
                    的夜裡
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="bfc4e47e1639498aa5d3736f15aff2e0">
              底線
            </h3>
            <Demo
              src={
                <>
                  這是<S>__</S>加上底線的文字<S>__</S>。{"\n"}在<S>__</S>飄雪<S>__</S>的夜裡
                </>
              }
              out={
                <>
                  <p>
                    這是<u>加上底線的文字</u>。
                  </p>
                  <p>
                    在<u>飄雪</u>的夜裡
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="254b04500d7f4b34a587f991345820c6">
              刪除線
            </h3>
            <Demo
              src={
                <>
                  <S>~~</S>地球是平的。<S>~~</S>大家都知道地球是圓的。{"\n"}在<S>~~</S>飄雪<S>~~</S>的夜裡
                </>
              }
              out={
                <>
                  <p>
                    <s>地球是平的。</s>大家都知道地球是圓的。
                  </p>
                  <p>
                    在<s>飄雪</s>的夜裡
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="08e18b2ae7234245bb41c95fae693129">
              螢光筆
            </h3>
            <Demo
              src={
                <>
                  這是<S>==</S>用螢光筆強調的文字<S>==</S>。{"\n"}<S>==</S>地球是圓的<S>==</S>，這是大家都知道的事。{"\n"}在<S>==</S>飄雪<S>==</S>的夜裡
                </>
              }
              out={
                <>
                  <p>
                    這是<mark>用螢光筆強調的文字</mark>。
                  </p>
                  <p>
                    <mark>地球是圓的</mark>，這是大家都知道的事。
                  </p>
                  <p>
                    在<mark>飄雪</mark>的夜裡
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="29a4df8b0f794079b0b70a4643e6ea5e">
              組合樣式
            </h3>
            <Demo
              src={
                <>
                  也可以像這樣<S>{"==//**__~~"}</S>組合使用<S>{"__~~**//=="}</S>。{"\n"}<S>{"**==__"}</S>符號的順序<S>{"==**__"}</S>並不重要。{"\n"}<S>==</S>不同的格式<S>__</S>也能交錯<S>==</S>套用。<S>__</S>
                </>
              }
              out={
                <>
                  <p>
                    也可以像這樣
                    <strong>
                      <em>
                        <u>
                          <s>
                            <mark>組合使用</mark>
                          </s>
                        </u>
                      </em>
                    </strong>
                    。
                  </p>
                  <p>
                    <strong>
                      <u>
                        <mark>符號的順序</mark>
                      </u>
                    </strong>
                    並不重要。
                  </p>
                  <p>
                    <mark>
                      不同的格式<u>也能交錯</u>
                    </mark>
                    <u>套用。</u>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="540390c2e00e4260aa3850436f855623">
              ❌ 錯誤的用法
            </h3>
            <p className="pc-md-p">
              使用文字樣式時，符號內側緊鄰的位置不能有空格。
            </p>
            <Demo
              src={
                <>
                  這是<S>**</S> 粗體字<S>**</S>。 ❌{"\n"}這是<S>//</S>斜體字 <S>//</S>。 ❌{"\n"}非常<S>{"//**"}</S> 重要的 <S>{"**//"}</S>文字 ❌
                </>
              }
            />
          </div>
        </section>

        {/* ——— II. 標題 ——— */}
        <section className="pc-part" aria-label="標題">
          <PartHead part={PARTS[1]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={
                <>
                  <S>#</S> 一級標題{"\n"}
                  <S>##</S> 二級標題{"\n"}
                  <S>###</S> 三級標題
                </>
              }
              out={
                <>
                  <div className="pc-md-hl1">一級標題</div>
                  <div className="pc-md-hl2">二級標題</div>
                  <div className="pc-md-hl3">三級標題</div>
                </>
              }
            />
          </div>
        </section>

        {/* ——— III. 分隔線 ——— */}
        <section className="pc-part" aria-label="分隔線">
          <PartHead part={PARTS[2]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={<S>-----</S>}
              out={<hr className="pc-md-hr" />}
            />
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="pc-cta">
          <h2>關於格式，<wbr />還有疑問嗎？</h2>
          <p className="pc-cta-sub">
            任何問題，<wbr />都歡迎隨時<wbr />與我們聯絡。🙂
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              寄信給我們
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>

        {/* ——— Colophon ——— */}
        <section className="pc-md-colophon">
          <p className="pc-finenote">
            This document was created by referring to{" "}
            <a href="http://markdownguide.org/">markdownguide.org</a>.
          </p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/guide/markdown/" lang="zh-tw" />

      <GoogleAnalytics />
    </>
  );
}
