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

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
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
