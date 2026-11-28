import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned English Markdown guide, in the home design language. Every
// rule is shown as a small "you write → you get" pair: the source side in
// monospace with the markers picked out in teal, the result side rendered
// in the book serif — like a page from the app itself. The copy and the
// examples are the legacy guide verbatim; sections keep their legacy
// Notion block ids so existing #deep-links continue to work.
// Part IV (ruby) is new copy with no legacy page behind it, so its anchor
// is the readable #ruby — the same id in every language.

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
}

// Ruby as the app draws it: the reading set small above the base text.
// <rp> keeps "漢字(kanji)" readable where ruby isn't supported.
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
        {labels && <div className="pc-md-side-label">You write</div>}
        <pre>{src}</pre>
      </div>
      {out && (
        <>
          <div className="pc-md-arrow" aria-hidden="true">
            ‣
          </div>
          <div className="pc-md-side">
            {labels && <div className="pc-md-side-label">You get</div>}
            <div className="pc-md-render">{out}</div>
          </div>
        </>
      )}
    </figure>
  );
}

const PARTS = [
  {
    id: "b71d763f31cb430a908375fe2c7b30ae",
    numeral: "I",
    title: "Text Styles",
    sample: "**bold**",
  },
  {
    id: "1b0d24c7fe094c37a95c091e39e2fca9",
    numeral: "II",
    title: "Headings",
    sample: "# heading",
  },
  {
    id: "ef61f626ca984880bcd3b2ce64faf36e",
    numeral: "III",
    title: "Horizontal rule",
    sample: "-----",
  },
  {
    id: "ruby",
    numeral: "IV",
    title: "Ruby",
    sample: "｜漢字《kanji》",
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

export default function GuideMarkdownEn() {
  return (
    <>
      <TopNav />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Guide</Kicker>
          <h1>Format Text</h1>
          <p className="pc-hero-sub">
            PenCake uses{" "}
            <a href="https://en.wikipedia.org/wiki/Markdown">Markdown</a> to
            format text. Markdown is a language that you can add formatting
            elements to plain text using symbols. Markdown makes formatting
            quick and easy.
          </p>
          <div className="pc-note pc-md-intro-note">
            <span className="pc-note-emoji" aria-hidden="true">
              💡
            </span>
            <p>
              In PenCake, for more flexible and intuitive formatting, some
              commonly used Markdown syntax has been modified. Therefore, the
              Markdown syntax below is only compatible with PenCake.
            </p>
          </div>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-md-contents">
          <nav className="pc-toc" aria-label="Guide sections">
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

        {/* ——— I. Text Styles ——— */}
        <section className="pc-part" aria-label="Text Styles">
          <PartHead part={PARTS[0]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub" id="c7227a6a968045dfadc655d00d9093f7">
              Bold
            </h3>
            <Demo
              labels
              src={
                <>
                  This is <S>**</S>bold text<S>**</S>.{"\n"}Love<S>**</S>and
                  <S>**</S>peace
                </>
              }
              out={
                <>
                  <p>
                    This is <strong>bold text</strong>.
                  </p>
                  <p>
                    Love<strong>and</strong>peace
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="de785d88d0de48ce952a89b1453ffb6a">
              Italic
            </h3>
            <Demo
              src={
                <>
                  This is <S>//</S>italicized text<S>//</S>.{"\n"}Love<S>//</S>
                  and<S>//</S>peace
                </>
              }
              out={
                <>
                  <p>
                    This is <em>italicized text</em>.
                  </p>
                  <p>
                    Love<em>and</em>peace
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="edbf53a69698477689d6864edcf850b6">
              Bold and Italic
            </h3>
            <Demo
              src={
                <>
                  This is <S>{"//**"}</S>bold and italicized<S>{"**//"}</S>{" "}
                  text.{"\n"}This text is <S>{"**//"}</S>really important
                  <S>{"**//"}</S>.{"\n"}Love<S>{"**//"}</S>and<S>{"//**"}</S>
                  peace
                </>
              }
              out={
                <>
                  <p>
                    This is{" "}
                    <strong>
                      <em>bold and italicized</em>
                    </strong>{" "}
                    text.
                  </p>
                  <p>
                    This text is{" "}
                    <strong>
                      <em>really important</em>
                    </strong>
                    .
                  </p>
                  <p>
                    Love
                    <strong>
                      <em>and</em>
                    </strong>
                    peace
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="8c568d178c7b4c279264045201167c61">
              Underline
            </h3>
            <Demo
              src={
                <>
                  This is <S>__</S>underlined text<S>__</S>.{"\n"}Love<S>__</S>
                  and<S>__</S>peace
                </>
              }
              out={
                <>
                  <p>
                    This is <u>underlined text</u>.
                  </p>
                  <p>
                    Love<u>and</u>peace
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="566e818000c44a3584c2097f257dda1a">
              Strikethrough
            </h3>
            <Demo
              src={
                <>
                  <S>~~</S>The world is flat.<S>~~</S> We now know that the
                  world is round.{"\n"}Love<S>~~</S>and<S>~~</S>peace
                </>
              }
              out={
                <>
                  <p>
                    <s>The world is flat.</s> We now know that the world is
                    round.
                  </p>
                  <p>
                    Love<s>and</s>peace
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="92fd37daf5854f8989e739769d36449e">
              Highlight
            </h3>
            <Demo
              src={
                <>
                  This is <S>==</S>highlighted<S>==</S> text.{"\n"}We now know
                  that <S>==</S>the world is round<S>==</S>.{"\n"}Love<S>==</S>
                  and<S>==</S>peace
                </>
              }
              out={
                <>
                  <p>
                    This is <mark>highlighted</mark> text.
                  </p>
                  <p>
                    We now know that <mark>the world is round</mark>.
                  </p>
                  <p>
                    Love<mark>and</mark>peace
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="b8b7d0b14baa45909f019de6222c1171">
              Combination of Styles
            </h3>
            <Demo
              src={
                <>
                  This is <S>{"==//**__~~"}</S>also available<S>{"__~~**//=="}</S>
                  .{"\n"}The <S>{"**==__"}</S>symbols’ order<S>{"==**__"}</S>{" "}
                  does not matter.{"\n"}
                  <S>==</S>It is possible to <S>__</S>cross-specify<S>==</S>{" "}
                  different styles<S>__</S>.
                </>
              }
              out={
                <>
                  <p>
                    This is{" "}
                    <strong>
                      <em>
                        <u>
                          <s>
                            <mark>also available</mark>
                          </s>
                        </u>
                      </em>
                    </strong>
                    .
                  </p>
                  <p>
                    The{" "}
                    <strong>
                      <u>
                        <mark>symbols’ order</mark>
                      </u>
                    </strong>{" "}
                    does not matter.
                  </p>
                  <p>
                    <mark>
                      It is possible to <u>cross-specify</u>
                    </mark>
                    <u> different styles</u>.
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="51bed89c86af4fafba26ea0aed0eb022">
              ❌ Don’t do this
            </h3>
            <p className="pc-md-p">
              Text styles must not have spaces right next to the inside of the
              symbols.
            </p>
            <Demo
              src={
                <>
                  This is <S>**</S> bold text<S>**</S>. ❌{"\n"}This is{" "}
                  <S>//</S>italicized text <S>//</S>. ❌{"\n"}Really{" "}
                  <S>{"//**"}</S> very <S>{"**//"}</S> important text ❌
                </>
              }
            />
          </div>
        </section>

        {/* ——— II. Headings ——— */}
        <section className="pc-part" aria-label="Headings">
          <PartHead part={PARTS[1]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={
                <>
                  <S>#</S> Heading level 1{"\n"}
                  <S>##</S> Heading level 2{"\n"}
                  <S>###</S> Heading level 3
                </>
              }
              out={
                <>
                  <div className="pc-md-hl1">Heading level 1</div>
                  <div className="pc-md-hl2">Heading level 2</div>
                  <div className="pc-md-hl3">Heading level 3</div>
                </>
              }
            />
          </div>
        </section>

        {/* ——— III. Horizontal rule ——— */}
        <section className="pc-part" aria-label="Horizontal rule">
          <PartHead part={PARTS[2]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={<S>-----</S>}
              out={<hr className="pc-md-hr" />}
            />
          </div>
        </section>

        {/* ——— IV. Ruby ——— */}
        <section className="pc-part" aria-label="Ruby">
          <PartHead part={PARTS[3]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub">Adding ruby</h3>
            <p className="pc-md-p">
              You can set a reading or a short gloss in small text above a
              word. This small text is called ruby. Type a vertical bar{" "}
              <b className="pc-md-sym">｜</b> followed by the text you want to
              annotate, then put the text to show above it inside{" "}
              <b className="pc-md-sym">《 》</b> right after.
            </p>
            <Demo
              labels
              src={
                <>
                  I’m learning <RS base="漢字" ruby="kanji" />.{"\n"}
                  Three days in <RS base="東京" ruby="Tokyo" />
                  {"\n"}
                  She drew <RS base="the holy sword" ruby="Excalibur" />.
                </>
              }
              out={
                <>
                  <p>
                    I’m learning <R base="漢字" ruby="kanji" />.
                  </p>
                  <p>
                    Three days in <R base="東京" ruby="Tokyo" />
                  </p>
                  <p>
                    She drew <R base="the holy sword" ruby="Excalibur" />.
                  </p>
                </>
              }
            />
            <p className="pc-md-caption">
              Ruby is widely used in Japanese text, so 漢字 is given its
              Japanese reading here. In Chinese it’s read hànzì, and in Korean,
              hanja.
            </p>
            <p className="pc-md-p pc-md-p-after">
              The vertical bar can be either full-width{" "}
              <b className="pc-md-sym">｜</b> or half-width{" "}
              <b className="pc-md-sym">|</b>.
            </p>

            <h3 className="pc-md-sub">From the toolbar</h3>
            <p className="pc-md-p">
              In the toolbar row with B, I and U, tap the{" "}
              <b className="pc-md-sym">⋯</b> button at the right end to bring
              up the ruby{" "}
              <span className="pc-md-nobr">
                button
                <RubyButton />.
              </span>{" "}
              Select some text and tap the ruby button:
              the selection becomes{" "}
              <span className="pc-md-sample">｜漢字《》</span> and the
              cursor moves inside <b className="pc-md-sym">《 》</b>, so all
              that’s left is to type the text to show above it.
            </p>
            <p className="pc-md-p">
              If you tap the ruby button without selecting any text,{" "}
              <span className="pc-md-sample">｜《》</span> is inserted and the
              cursor is placed right after <b className="pc-md-sym">｜</b>.
            </p>

            <h3 className="pc-md-sub">Combining with formatting</h3>
            <p className="pc-md-p">
              To format ruby, wrap the entire ruby markup in formatting
              symbols. Formatting symbols written inside the ruby markup
              aren’t applied; they appear as plain characters.
            </p>
            <Demo
              src={
                <>
                  I’m learning <S>**</S>
                  <RS base="漢字" ruby="kanji" />
                  <S>**</S>.{"\n"}
                  Three days in <S>==</S>
                  <RS base="東京" ruby="Tokyo" />
                  <S>==</S>
                </>
              }
              out={
                <>
                  <p>
                    I’m learning{" "}
                    <strong>
                      <R base="漢字" ruby="kanji" />
                    </strong>
                    .
                  </p>
                  <p>
                    Three days in{" "}
                    <mark>
                      <R base="東京" ruby="Tokyo" />
                    </mark>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub">❌ Don’t do this</h3>
            <p className="pc-md-p">
              Ruby won’t appear if you leave out the vertical bar, or if
              there’s a space right after <b className="pc-md-sym">｜</b> or
              right before <b className="pc-md-sym">《</b>. Ruby markup must
              fit on one line: the annotated text can be up to 20 characters,
              and the ruby up to 50.
            </p>
            <Demo
              src={
                <>
                  漢字<S>《</S>kanji<S>》</S> ❌{"\n"}
                  <S>｜</S> 漢字<S>《</S>kanji<S>》</S> ❌{"\n"}
                  <S>｜</S>漢字 <S>《</S>kanji<S>》</S> ❌
                </>
              }
            />

            <div className="pc-note pc-md-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <div>
                <p>
                  If you’d rather not display ruby, turn off{" "}
                  <code>Ruby Text</code> in <code>Main Menu</code> &gt;{" "}
                  <code>Settings</code> &gt; <code>Preferences</code>. The
                  symbols will then appear as you typed them.
                </p>
                <p>
                  Entries with ruby use “Spacious” line spacing in reading
                  mode, even if Line Spacing is set to “Compact”.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="pc-cta">
          <h2>Questions about formatting?</h2>
          <p className="pc-cta-sub">
            If you have any questions, please feel free to contact us. 🙂
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              Write to us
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
      <Footer path="/guide/markdown/" />

      <GoogleAnalytics />
    </>
  );
}
