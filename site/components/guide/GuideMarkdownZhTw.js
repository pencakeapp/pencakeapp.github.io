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
// Part IV (ruby) is new copy with no legacy page behind it, so its anchor
// is the readable #ruby — the same id in every language. The app calls
// ruby 注音, so the page does too; the examples are a Zhuyin reading, a
// gloss and a translation. 《 》 is also the Chinese book-title mark, hence
// the extra sentence saying that 《 》 without a bar is left alone. Its
// paragraphs stay on one JSX line each: a line break would add a space
// mid-sentence.

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
}

// Ruby as the app draws it: the reading set small above the base text.
// <rp> keeps "漢字(ㄏㄢˋㄗˋ)" readable where ruby isn't supported.
function R({ base, ruby }) {
  return (
    <ruby>
      {base}
      <rp>(</rp>
      <rt>{ruby}</rt>
      <rp>)</rp>
    </ruby>
  );
}

// Ruby markup on the source side: ｜base《reading》 with the marks in teal.
function RS({ base, ruby, bar = "｜" }) {
  return (
    <>
      <S>{bar}</S>
      {base}
      <S>《</S>
      {ruby}
      <S>》</S>
    </>
  );
}

// The app's ruby button, drawn the way the app draws it: a small "abc"
// over an "A" set a little wide. Decorative: the words beside it name it.
function RubyButton() {
  return (
    <span className="pc-md-rbtn" aria-hidden="true">
      <span className="pc-md-rbtn-rt">abc</span>
      <span className="pc-md-rbtn-rb pc-md-rbtn-wide">A</span>
    </span>
  );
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
  {
    id: "ruby",
    numeral: "IV",
    title: "注音",
    sample: "｜漢字《ㄏㄢˋㄗˋ》",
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

        {/* ——— IV. 注音 ——— */}
        <section className="pc-part" aria-label="注音">
          <PartHead part={PARTS[3]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub">加上注音</h3>
            <p className="pc-md-p">
              可以在文字上方用小字標上讀音或簡短的註解。這種小字在 PenCake 裡叫作注音。先輸入垂直線<b className="pc-md-sym">｜</b>，接著寫要加注音的文字，再緊接著在<b className="pc-md-sym">《 》</b>裡寫上要顯示在上方的小字。
            </p>
            <Demo
              labels
              src={
                <>
                  我在學<RS base="漢字" ruby="ㄏㄢˋㄗˋ" />。{"\n"}
                  她拔出了<RS base="聖劍" ruby="Excalibur" />。{"\n"}
                  <RS base="New York" ruby="紐約" />的冬天
                </>
              }
              out={
                <>
                  <p>
                    我在學<R base="漢字" ruby="ㄏㄢˋㄗˋ" />。
                  </p>
                  <p>
                    她拔出了<R base="聖劍" ruby="Excalibur" />。
                  </p>
                  <p>
                    <R base="New York" ruby="紐約" />的冬天
                  </p>
                </>
              }
            />
            <p className="pc-md-p pc-md-p-after">
              垂直線用全形的<b className="pc-md-sym">｜</b>或半形的 <b className="pc-md-sym">|</b> 都可以。
            </p>

            <h3 className="pc-md-sub">從工具列輸入</h3>
            <p className="pc-md-p">
              在工具列中 <span className="pc-md-nobr">B、I、U</span> 所在的那一列，按最右邊的<b className="pc-md-sym">⋯</b>按鈕，就會出現注音<span className="pc-md-nobr">按鈕<RubyButton />。</span>選取文字後按下注音按鈕，選取的文字就會變成<span className="pc-md-sample">｜漢字《》</span>，游標也會移到<b className="pc-md-sym">《 》</b>裡，接著只要輸入上方的小字即可。
            </p>
            <p className="pc-md-p">
              如果沒有選取文字就按下注音按鈕，會插入<span className="pc-md-sample">｜《》</span>，游標則停在<b className="pc-md-sym">｜</b>後面。
            </p>

            <h3 className="pc-md-sub">搭配文字格式</h3>
            <p className="pc-md-p">
              要為注音套用格式，請用格式符號把整段注音語法包起來。寫在注音語法裡面的格式符號不會生效，會直接顯示為一般文字。
            </p>
            <Demo
              src={
                <>
                  我在學<S>**</S>
                  <RS base="漢字" ruby="ㄏㄢˋㄗˋ" />
                  <S>**</S>。{"\n"}
                  她拔出了<S>==</S>
                  <RS base="聖劍" ruby="Excalibur" />
                  <S>==</S>。
                </>
              }
              out={
                <>
                  <p>
                    我在學
                    <strong>
                      <R base="漢字" ruby="ㄏㄢˋㄗˋ" />
                    </strong>
                    。
                  </p>
                  <p>
                    她拔出了
                    <mark>
                      <R base="聖劍" ruby="Excalibur" />
                    </mark>
                    。
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub">❌ 錯誤的用法</h3>
            <p className="pc-md-p">
              如果省略垂直線，或在<b className="pc-md-sym">｜</b>後面、<b className="pc-md-sym">《</b>前面留了空格，就不會顯示為注音。注音語法必須寫在同一行內，加注音的文字最多 20 個字元，注音最多 50 個字元。前面沒有垂直線的<b className="pc-md-sym">《 》</b>會照常顯示為書名號。
            </p>
            <Demo
              src={
                <>
                  漢字<S>《</S>ㄏㄢˋㄗˋ<S>》</S> ❌{"\n"}
                  <S>｜</S> 漢字<S>《</S>ㄏㄢˋㄗˋ<S>》</S> ❌{"\n"}
                  <S>｜</S>漢字 <S>《</S>ㄏㄢˋㄗˋ<S>》</S> ❌
                </>
              }
            />

            <div className="pc-note pc-md-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <div>
                <p>
                  如果不想顯示注音，請前往<code>主選單</code> &gt; <code>設定</code> &gt; <code>偏好設定</code>，關閉<code>注音顯示</code>。關閉後，符號會照你輸入的樣子顯示。
                </p>
                <p>
                  含有注音的文章，即使行距設為「緊湊」，在閱讀模式下也會以「寬鬆」行距顯示。
                </p>
              </div>
            </div>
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
