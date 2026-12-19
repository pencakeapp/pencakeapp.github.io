import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Simplified Chinese (Mainland China) Markdown guide —
// GuideMarkdownEn/Ko/Ja/ZhTw's layout with the legacy zh-CN copy
// (content/zh-cn/guide-markdown.json) reworded into natural Mainland
// Chinese. The examples follow the Korean guide: two Chinese lines per
// style, the second ("在飘雪的夜里") showing a marker mid-phrase, in place of
// the legacy page's English sample lines. Style names follow the app (the
// desktop toolbar calls highlight 突出显示).
// Sections keep their legacy Notion block ids so #deep-links keep working.
// Part IV (ruby) is new copy with no legacy page behind it, so its anchor
// is the readable #ruby — the same id in every language. The app calls
// ruby 注音, so the page does too; the examples are a pinyin reading, a
// gloss and a translation. 《 》 is also the Chinese book-title mark, hence
// the extra sentence saying that 《 》 without a bar is left alone. Its
// paragraphs stay on one JSX line each: a line break would add a space
// mid-sentence.

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
}

// Ruby as the app draws it: the reading set small above the base text.
// <rp> keeps "汉字(hànzì)" readable where ruby isn't supported.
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
        {labels && <div className="pc-md-side-label">这样写</div>}
        <pre>{src}</pre>
      </div>
      {out && (
        <>
          <div className="pc-md-arrow" aria-hidden="true">
            ‣
          </div>
          <div className="pc-md-side">
            {labels && <div className="pc-md-side-label">就会变成</div>}
            <div className="pc-md-render">{out}</div>
          </div>
        </>
      )}
    </figure>
  );
}

const PARTS = [
  {
    id: "2e39a09470744607a985032ed819266c",
    numeral: "I",
    title: "文本样式",
    sample: "**粗体**",
  },
  {
    id: "e1b9fda504bf45a7ae9d8e70b945199b",
    numeral: "II",
    title: "标题",
    sample: "# 标题",
  },
  {
    id: "ffec1549a4d0412db390df8a2ddef807",
    numeral: "III",
    title: "分割线",
    sample: "-----",
  },
  {
    id: "ruby",
    numeral: "IV",
    title: "注音",
    sample: "｜汉字《hànzì》",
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

export default function GuideMarkdownZhCn() {
  return (
    <>
      <TopNav home="/zh-cn/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>指南</Kicker>
          <h1>设置文本格式</h1>
          <p className="pc-hero-sub">
            PenCake&nbsp;使用 <a href="https://zh.wikipedia.org/zh-cn/Markdown">Markdown</a> 设置文本格式。
            <wbr />Markdown&nbsp;是一种<wbr />用符号<wbr />为纯文本<wbr />添加格式的语言，<wbr />能让你<wbr />快速又轻松地<wbr />设置格式。
          </p>
          <div className="pc-note pc-md-intro-note">
            <span className="pc-note-emoji" aria-hidden="true">
              💡
            </span>
            <p>
              为了让格式编辑更灵活、更直观，PenCake 对常用的 Markdown 语法做了部分调整。因此，以下语法仅适用于 PenCake。
            </p>
          </div>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-md-contents">
          <nav className="pc-toc" aria-label="指南目录">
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

        {/* ——— I. 文本样式 ——— */}
        <section className="pc-part" aria-label="文本样式">
          <PartHead part={PARTS[0]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub" id="087127c0fd774e2db5ed134fc663fca4">
              粗体
            </h3>
            <Demo
              labels
              src={
                <>
                  这是<S>**</S>粗体字<S>**</S>。{"\n"}在<S>**</S>飘雪<S>**</S>的夜里
                </>
              }
              out={
                <>
                  <p>
                    这是<strong>粗体字</strong>。
                  </p>
                  <p>
                    在<strong>飘雪</strong>的夜里
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="bf07422ddc5b4a28ba80a26c893f3aee">
              斜体
            </h3>
            <Demo
              src={
                <>
                  这是<S>//</S>斜体字<S>//</S>。{"\n"}在<S>//</S>飘雪<S>//</S>的夜里
                </>
              }
              out={
                <>
                  <p>
                    这是<em>斜体字</em>。
                  </p>
                  <p>
                    在<em>飘雪</em>的夜里
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="d2b692200b2c438dbacdf36844640944">
              粗体与斜体
            </h3>
            <Demo
              src={
                <>
                  这是<S>{"//**"}</S>粗斜体<S>{"**//"}</S>的文字。{"\n"}这段文字<S>{"**//"}</S>非常重要<S>{"**//"}</S>。{"\n"}在<S>{"**//"}</S>飘雪<S>{"//**"}</S>的夜里
                </>
              }
              out={
                <>
                  <p>
                    这是
                    <strong>
                      <em>粗斜体</em>
                    </strong>
                    的文字。
                  </p>
                  <p>
                    这段文字
                    <strong>
                      <em>非常重要</em>
                    </strong>
                    。
                  </p>
                  <p>
                    在
                    <strong>
                      <em>飘雪</em>
                    </strong>
                    的夜里
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="8002876b21494d059ec0e6dbdfa40b94">
              下划线
            </h3>
            <Demo
              src={
                <>
                  这是<S>__</S>加了下划线的文字<S>__</S>。{"\n"}在<S>__</S>飘雪<S>__</S>的夜里
                </>
              }
              out={
                <>
                  <p>
                    这是<u>加了下划线的文字</u>。
                  </p>
                  <p>
                    在<u>飘雪</u>的夜里
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="fa58b0a157b54ea281ef3060c7d83ac3">
              删除线
            </h3>
            <Demo
              src={
                <>
                  <S>~~</S>地球是平的。<S>~~</S>大家都知道地球是圆的。{"\n"}在<S>~~</S>飘雪<S>~~</S>的夜里
                </>
              }
              out={
                <>
                  <p>
                    <s>地球是平的。</s>大家都知道地球是圆的。
                  </p>
                  <p>
                    在<s>飘雪</s>的夜里
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="92c8ad6a2b14457cb20a27607b9f214f">
              突出显示
            </h3>
            <Demo
              src={
                <>
                  这是<S>==</S>突出显示的文字<S>==</S>。{"\n"}<S>==</S>地球是圆的<S>==</S>，这是大家都知道的事。{"\n"}在<S>==</S>飘雪<S>==</S>的夜里
                </>
              }
              out={
                <>
                  <p>
                    这是<mark>突出显示的文字</mark>。
                  </p>
                  <p>
                    <mark>地球是圆的</mark>，这是大家都知道的事。
                  </p>
                  <p>
                    在<mark>飘雪</mark>的夜里
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="b7bf7e14ccb64e1390a139cb3cc56853">
              组合样式
            </h3>
            <Demo
              src={
                <>
                  也可以像这样<S>{"==//**__~~"}</S>组合使用<S>{"__~~**//=="}</S>。{"\n"}<S>{"**==__"}</S>符号的顺序<S>{"==**__"}</S>并不重要。{"\n"}<S>==</S>不同的格式<S>__</S>也能交错<S>==</S>使用。<S>__</S>
                </>
              }
              out={
                <>
                  <p>
                    也可以像这样
                    <strong>
                      <em>
                        <u>
                          <s>
                            <mark>组合使用</mark>
                          </s>
                        </u>
                      </em>
                    </strong>
                    。
                  </p>
                  <p>
                    <strong>
                      <u>
                        <mark>符号的顺序</mark>
                      </u>
                    </strong>
                    并不重要。
                  </p>
                  <p>
                    <mark>
                      不同的格式<u>也能交错</u>
                    </mark>
                    <u>使用。</u>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="e79d8c99eae045b19a6ec1162003bab3">
              ❌ 错误的用法
            </h3>
            <p className="pc-md-p">
              使用文本样式时，符号的内侧不能紧挨着空格。
            </p>
            <Demo
              src={
                <>
                  这是<S>**</S> 粗体字<S>**</S>。 ❌{"\n"}这是<S>//</S>斜体字 <S>//</S>。 ❌{"\n"}非常<S>{"//**"}</S> 重要的 <S>{"**//"}</S>文字 ❌
                </>
              }
            />
          </div>
        </section>

        {/* ——— II. 标题 ——— */}
        <section className="pc-part" aria-label="标题">
          <PartHead part={PARTS[1]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={
                <>
                  <S>#</S> 一级标题{"\n"}
                  <S>##</S> 二级标题{"\n"}
                  <S>###</S> 三级标题
                </>
              }
              out={
                <>
                  <div className="pc-md-hl1">一级标题</div>
                  <div className="pc-md-hl2">二级标题</div>
                  <div className="pc-md-hl3">三级标题</div>
                </>
              }
            />
          </div>
        </section>

        {/* ——— III. 分割线 ——— */}
        <section className="pc-part" aria-label="分割线">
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
            <h3 className="pc-md-sub">添加注音</h3>
            <p className="pc-md-p">
              可以在文字上方用小字标注读音或简短的释义。这种小字在 PenCake 中叫作注音。先输入竖线<b className="pc-md-sym">｜</b>，接着写要加注音的文字，再紧接着在<b className="pc-md-sym">《 》</b>里写上要显示在上方的小字。
            </p>
            <Demo
              labels
              src={
                <>
                  我在学<RS base="汉字" ruby="hànzì" />。{"\n"}
                  她拔出了<RS base="圣剑" ruby="Excalibur" />。{"\n"}
                  <RS base="New York" ruby="纽约" />的冬天
                </>
              }
              out={
                <>
                  <p>
                    我在学<R base="汉字" ruby="hànzì" />。
                  </p>
                  <p>
                    她拔出了<R base="圣剑" ruby="Excalibur" />。
                  </p>
                  <p>
                    <R base="New York" ruby="纽约" />的冬天
                  </p>
                </>
              }
            />
            <p className="pc-md-p pc-md-p-after">
              竖线用全角的<b className="pc-md-sym">｜</b>或半角的 <b className="pc-md-sym">|</b> 都可以。
            </p>

            <h3 className="pc-md-sub">通过工具栏输入</h3>
            <p className="pc-md-p">
              在工具栏中 <span className="pc-md-nobr">B、I、U</span> 所在的那一行，点击最右边的<b className="pc-md-sym">⋯</b>按钮，就会出现注音<span className="pc-md-nobr">按钮<RubyButton />。</span>选中文字后点击注音按钮，选中的文字就会变成<span className="pc-md-sample">｜汉字《》</span>，光标也会移到<b className="pc-md-sym">《 》</b>里，接着只需输入上方的小字即可。
            </p>
            <p className="pc-md-p">
              如果没有选中文字就点击注音按钮，会插入<span className="pc-md-sample">｜《》</span>，光标则停在<b className="pc-md-sym">｜</b>后面。
            </p>

            <h3 className="pc-md-sub">搭配文本格式</h3>
            <p className="pc-md-p">
              要为注音设置格式，请用格式符号把整段注音语法括起来。写在注音语法里面的格式符号不会生效，会直接显示为普通文字。
            </p>
            <Demo
              src={
                <>
                  我在学<S>**</S>
                  <RS base="汉字" ruby="hànzì" />
                  <S>**</S>。{"\n"}
                  她拔出了<S>==</S>
                  <RS base="圣剑" ruby="Excalibur" />
                  <S>==</S>。
                </>
              }
              out={
                <>
                  <p>
                    我在学
                    <strong>
                      <R base="汉字" ruby="hànzì" />
                    </strong>
                    。
                  </p>
                  <p>
                    她拔出了
                    <mark>
                      <R base="圣剑" ruby="Excalibur" />
                    </mark>
                    。
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub">❌ 错误的用法</h3>
            <p className="pc-md-p">
              如果省略竖线，或在<b className="pc-md-sym">｜</b>后面、<b className="pc-md-sym">《</b>前面留了空格，就不会显示为注音。注音语法必须写在同一行内，加注音的文字最多 20 个字符，注音最多 50 个字符。前面没有竖线的<b className="pc-md-sym">《 》</b>会照常显示为书名号。
            </p>
            <Demo
              src={
                <>
                  汉字<S>《</S>hànzì<S>》</S> ❌{"\n"}
                  <S>｜</S> 汉字<S>《</S>hànzì<S>》</S> ❌{"\n"}
                  <S>｜</S>汉字 <S>《</S>hànzì<S>》</S> ❌
                </>
              }
            />

            <div className="pc-note pc-md-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <div>
                <p>
                  如果不想显示注音，请前往<code>主菜单</code> &gt; <code>设置</code> &gt; <code>偏好设置</code>，关闭<code>注音显示</code>。关闭后，符号会按你输入的样子显示。
                </p>
                <p>
                  含有注音的文章，即使行距设为<span className="pc-zh-punct-sans">“</span>紧凑<span className="pc-zh-punct-sans">”</span>，在阅读模式下也会以<span className="pc-zh-punct-sans">“</span>宽松<span className="pc-zh-punct-sans">”</span>行距显示。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="pc-cta">
          <h2>关于格式，<wbr />还有疑问吗？</h2>
          <p className="pc-cta-sub">
            有任何问题，<wbr />都欢迎随时<wbr />联系我们。🙂
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              给我们发邮件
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
      <Footer path="/guide/markdown/" lang="zh-cn" />

      <GoogleAnalytics />
    </>
  );
}
