import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned German Markdown guide — GuideMarkdownEn/Ko's layout with the
// legacy German copy (content/de/guide-markdown.json) reworded into
// natural German (du); the intro is based on the app's own German Markdown
// help text. The examples follow the Korean guide: two German lines per
// style, the second ("Sonnen**blume**") showing that a marker works flush
// against letters, inside a word — like EN "Love**and**peace" and KO
// "눈이**내리는**밤" — in place of the legacy page's "Liebe**und**Frieden".
// The desktop app has no German UI, so style names follow the legacy
// German guide (Fett, Kursiv, Unterstrichen, Durchgestrichen,
// Hervorhebung, Überschriften, Horizontale Linie). The legacy German
// colophon was in English, so it stays English here.
// Sections keep their legacy Notion block ids so #deep-links keep working
// (the legacy German page reused the English page's block ids).

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
}

function Demo({ src, out, labels = false }) {
  return (
    <figure className={"pc-md-demo" + (out ? "" : " pc-md-demo-solo")}>
      <div className="pc-md-side pc-md-src">
        {labels && <div className="pc-md-side-label">Du schreibst</div>}
        <pre>{src}</pre>
      </div>
      {out && (
        <>
          <div className="pc-md-arrow" aria-hidden="true">
            ‣
          </div>
          <div className="pc-md-side">
            {labels && <div className="pc-md-side-label">So sieht es aus</div>}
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
    title: "Textstile",
    sample: "**fett**",
  },
  {
    id: "1b0d24c7fe094c37a95c091e39e2fca9",
    numeral: "II",
    title: "Überschriften",
    sample: "# Überschrift",
  },
  {
    id: "ef61f626ca984880bcd3b2ce64faf36e",
    numeral: "III",
    title: "Horizontale Linie",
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

export default function GuideMarkdownDe() {
  return (
    <>
      <TopNav home="/de/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Anleitung</Kicker>
          <h1>Text formatieren</h1>
          <p className="pc-hero-sub">
            PenCake verwendet{" "}
            <a href="https://de.wikipedia.org/wiki/Markdown">Markdown</a> zur
            Textformatierung. Markdown ist eine Sprache, mit der du mithilfe
            von Symbolen Formatierungen zu einfachem Text hinzufügen kannst.
            Markdown macht das Formatieren schnell und einfach.
          </p>
          <div className="pc-note pc-md-intro-note">
            <span className="pc-note-emoji" aria-hidden="true">
              💡
            </span>
            <p>
              Damit sich Text flexibler und intuitiver formatieren lässt, hat
              PenCake einen Teil der gängigen Markdown-Syntax abgewandelt. Die
              folgende Markdown-Syntax ist daher nur mit PenCake kompatibel.
            </p>
          </div>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-md-contents">
          <nav className="pc-toc" aria-label="Abschnitte der Anleitung">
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

        {/* ——— I. Textstile ——— */}
        <section className="pc-part" aria-label="Textstile">
          <PartHead part={PARTS[0]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub" id="c7227a6a968045dfadc655d00d9093f7">
              Fett
            </h3>
            <Demo
              labels
              src={
                <>
                  Das ist <S>**</S>fetter Text<S>**</S>.{"\n"}Sonnen<S>**</S>blume<S>**</S>
                </>
              }
              out={
                <>
                  <p>
                    Das ist <strong>fetter Text</strong>.
                  </p>
                  <p>
                    Sonnen<strong>blume</strong>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="de785d88d0de48ce952a89b1453ffb6a">
              Kursiv
            </h3>
            <Demo
              src={
                <>
                  Das ist <S>//</S>kursiver Text<S>//</S>.{"\n"}Sonnen<S>//</S>blume<S>//</S>
                </>
              }
              out={
                <>
                  <p>
                    Das ist <em>kursiver Text</em>.
                  </p>
                  <p>
                    Sonnen<em>blume</em>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="edbf53a69698477689d6864edcf850b6">
              Fett und kursiv
            </h3>
            <Demo
              src={
                <>
                  Das ist <S>{"//**"}</S>fett und kursiv<S>{"**//"}</S> gesetzter Text.{"\n"}Dieser Text ist <S>{"**//"}</S>wirklich wichtig<S>{"**//"}</S>.{"\n"}Sonnen<S>{"**//"}</S>blume<S>{"//**"}</S>
                </>
              }
              out={
                <>
                  <p>
                    Das ist{" "}
                    <strong>
                      <em>fett und kursiv</em>
                    </strong>{" "}
                    gesetzter Text.
                  </p>
                  <p>
                    Dieser Text ist{" "}
                    <strong>
                      <em>wirklich wichtig</em>
                    </strong>
                    .
                  </p>
                  <p>
                    Sonnen
                    <strong>
                      <em>blume</em>
                    </strong>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="8c568d178c7b4c279264045201167c61">
              Unterstrichen
            </h3>
            <Demo
              src={
                <>
                  Das ist <S>__</S>unterstrichener Text<S>__</S>.{"\n"}Sonnen<S>__</S>blume<S>__</S>
                </>
              }
              out={
                <>
                  <p>
                    Das ist <u>unterstrichener Text</u>.
                  </p>
                  <p>
                    Sonnen<u>blume</u>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="566e818000c44a3584c2097f257dda1a">
              Durchgestrichen
            </h3>
            <Demo
              src={
                <>
                  <S>~~</S>Die Erde ist flach.<S>~~</S> Heute wissen wir, dass die Erde rund ist.{"\n"}Sonnen<S>~~</S>blume<S>~~</S>
                </>
              }
              out={
                <>
                  <p>
                    <s>Die Erde ist flach.</s> Heute wissen wir, dass die Erde
                    rund ist.
                  </p>
                  <p>
                    Sonnen<s>blume</s>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="92fd37daf5854f8989e739769d36449e">
              Hervorhebung
            </h3>
            <Demo
              src={
                <>
                  Das ist <S>==</S>hervorgehobener<S>==</S> Text.{"\n"}Heute wissen wir, dass <S>==</S>die Erde rund ist<S>==</S>.{"\n"}Sonnen<S>==</S>blume<S>==</S>
                </>
              }
              out={
                <>
                  <p>
                    Das ist <mark>hervorgehobener</mark> Text.
                  </p>
                  <p>
                    Heute wissen wir, dass <mark>die Erde rund ist</mark>.
                  </p>
                  <p>
                    Sonnen<mark>blume</mark>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="b8b7d0b14baa45909f019de6222c1171">
              Stile kombinieren
            </h3>
            <Demo
              src={
                <>
                  Das ist <S>{"==//**__~~"}</S>auch möglich<S>{"__~~**//=="}</S>.{"\n"}Die <S>{"**==__"}</S>Reihenfolge der Symbole<S>{"==**__"}</S> spielt keine Rolle.{"\n"}<S>==</S>Du kannst <S>__</S>verschiedene Stile<S>==</S> überlappen lassen<S>__</S>.
                </>
              }
              out={
                <>
                  <p>
                    Das ist{" "}
                    <strong>
                      <em>
                        <u>
                          <s>
                            <mark>auch möglich</mark>
                          </s>
                        </u>
                      </em>
                    </strong>
                    .
                  </p>
                  <p>
                    Die{" "}
                    <strong>
                      <u>
                        <mark>Reihenfolge der Symbole</mark>
                      </u>
                    </strong>{" "}
                    spielt keine Rolle.
                  </p>
                  <p>
                    <mark>
                      Du kannst <u>verschiedene Stile</u>
                    </mark>
                    <u> überlappen lassen</u>.
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="51bed89c86af4fafba26ea0aed0eb022">
              ❌ So bitte nicht
            </h3>
            <p className="pc-md-p">
              Bei Textstilen darf zwischen den Symbolen und dem umschlossenen
              Text kein Leerzeichen stehen.
            </p>
            <Demo
              src={
                <>
                  Das ist <S>**</S> fetter Text<S>**</S>. ❌{"\n"}Das ist <S>//</S>kursiver Text <S>//</S>. ❌{"\n"}Ein <S>{"//**"}</S> wirklich <S>{"**//"}</S> wichtiger Text ❌
                </>
              }
            />
          </div>
        </section>

        {/* ——— II. Überschriften ——— */}
        <section className="pc-part" aria-label="Überschriften">
          <PartHead part={PARTS[1]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={
                <>
                  <S>#</S> Überschrift der Ebene 1{"\n"}
                  <S>##</S> Überschrift der Ebene 2{"\n"}
                  <S>###</S> Überschrift der Ebene 3
                </>
              }
              out={
                <>
                  <div className="pc-md-hl1">Überschrift der Ebene 1</div>
                  <div className="pc-md-hl2">Überschrift der Ebene 2</div>
                  <div className="pc-md-hl3">Überschrift der Ebene 3</div>
                </>
              }
            />
          </div>
        </section>

        {/* ——— III. Horizontale Linie ——— */}
        <section className="pc-part" aria-label="Horizontale Linie">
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
          <h2>Fragen zum Formatieren?</h2>
          <p className="pc-cta-sub">
            Wenn du Fragen hast, melde dich gern bei uns. 🙂
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              Schreib uns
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
      <Footer path="/guide/markdown/" lang="de" />

      <GoogleAnalytics />
    </>
  );
}
