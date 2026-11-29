import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned French Markdown guide — GuideMarkdownEn/Ko's layout with the
// legacy French copy (content/fr/guide-markdown.json) reworded into
// natural standard French (tu). The examples follow the Korean guide: two
// French lines per style, the second ("Porte**feuille**") showing that a
// marker works flush against letters, inside a word — like EN
// "Love**and**peace" and KO "눈이**내리는**밤" — in place of the legacy
// page's "Amour**et**paix". The desktop app has no French UI, so style
// names follow the legacy French guide (Gras, Italique, Souligné, Barré,
// Surligné, Titres, Ligne horizontale). The legacy French colophon was
// already in French, so it stays French here.
// Sections keep their legacy Notion block ids so #deep-links keep working
// (the legacy French page reused the English page's block ids).

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
}

function Demo({ src, out, labels = false }) {
  return (
    <figure className={"pc-md-demo" + (out ? "" : " pc-md-demo-solo")}>
      <div className="pc-md-side pc-md-src">
        {labels && <div className="pc-md-side-label">Tu écris</div>}
        <pre>{src}</pre>
      </div>
      {out && (
        <>
          <div className="pc-md-arrow" aria-hidden="true">
            ‣
          </div>
          <div className="pc-md-side">
            {labels && <div className="pc-md-side-label">Tu obtiens</div>}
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
    title: "Styles de texte",
    sample: "**gras**",
  },
  {
    id: "1b0d24c7fe094c37a95c091e39e2fca9",
    numeral: "II",
    title: "Titres",
    sample: "# titre",
  },
  {
    id: "ef61f626ca984880bcd3b2ce64faf36e",
    numeral: "III",
    title: "Ligne horizontale",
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

export default function GuideMarkdownFr() {
  return (
    <>
      <TopNav home="/fr/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Guide</Kicker>
          <h1>Mettre en forme le texte</h1>
          <p className="pc-hero-sub">
            PenCake utilise le{" "}
            <a href="https://fr.wikipedia.org/wiki/Markdown">Markdown</a> pour
            mettre en forme le texte. Le Markdown est un langage qui te permet
            d’ajouter des éléments de mise en forme à du texte brut à l’aide de
            symboles. Avec le Markdown, la mise en forme devient rapide et
            facile.
          </p>
          <div className="pc-note pc-md-intro-note">
            <span className="pc-note-emoji" aria-hidden="true">
              💡
            </span>
            <p>
              Pour une mise en forme plus souple et plus intuitive, PenCake a
              modifié certains éléments couramment utilisés de la syntaxe
              Markdown. C’est pourquoi la syntaxe Markdown ci-dessous n’est
              compatible qu’avec PenCake.
            </p>
          </div>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-md-contents">
          <nav className="pc-toc" aria-label="Sections du guide">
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

        {/* ——— I. Styles de texte ——— */}
        <section className="pc-part" aria-label="Styles de texte">
          <PartHead part={PARTS[0]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub" id="c7227a6a968045dfadc655d00d9093f7">
              Gras
            </h3>
            <Demo
              labels
              src={
                <>
                  Voici du <S>**</S>texte en gras<S>**</S>.{"\n"}Porte<S>**</S>feuille<S>**</S>
                </>
              }
              out={
                <>
                  <p>
                    Voici du <strong>texte en gras</strong>.
                  </p>
                  <p>
                    Porte<strong>feuille</strong>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="de785d88d0de48ce952a89b1453ffb6a">
              Italique
            </h3>
            <Demo
              src={
                <>
                  Voici du <S>//</S>texte en italique<S>//</S>.{"\n"}Porte<S>//</S>feuille<S>//</S>
                </>
              }
              out={
                <>
                  <p>
                    Voici du <em>texte en italique</em>.
                  </p>
                  <p>
                    Porte<em>feuille</em>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="edbf53a69698477689d6864edcf850b6">
              Gras et italique
            </h3>
            <Demo
              src={
                <>
                  Voici du texte en <S>{"//**"}</S>gras et italique<S>{"**//"}</S>.{"\n"}Ce texte est <S>{"**//"}</S>vraiment important<S>{"**//"}</S>.{"\n"}Porte<S>{"**//"}</S>feuille<S>{"//**"}</S>
                </>
              }
              out={
                <>
                  <p>
                    Voici du texte en{" "}
                    <strong>
                      <em>gras et italique</em>
                    </strong>
                    .
                  </p>
                  <p>
                    Ce texte est{" "}
                    <strong>
                      <em>vraiment important</em>
                    </strong>
                    .
                  </p>
                  <p>
                    Porte
                    <strong>
                      <em>feuille</em>
                    </strong>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="8c568d178c7b4c279264045201167c61">
              Souligné
            </h3>
            <Demo
              src={
                <>
                  Voici du <S>__</S>texte souligné<S>__</S>.{"\n"}Porte<S>__</S>feuille<S>__</S>
                </>
              }
              out={
                <>
                  <p>
                    Voici du <u>texte souligné</u>.
                  </p>
                  <p>
                    Porte<u>feuille</u>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="566e818000c44a3584c2097f257dda1a">
              Barré
            </h3>
            <Demo
              src={
                <>
                  <S>~~</S>La Terre est plate.<S>~~</S> On sait aujourd’hui que la Terre est ronde.{"\n"}Porte<S>~~</S>feuille<S>~~</S>
                </>
              }
              out={
                <>
                  <p>
                    <s>La Terre est plate.</s> On sait aujourd’hui que la Terre
                    est ronde.
                  </p>
                  <p>
                    Porte<s>feuille</s>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="92fd37daf5854f8989e739769d36449e">
              Surligné
            </h3>
            <Demo
              src={
                <>
                  Voici du texte <S>==</S>surligné<S>==</S>.{"\n"}On sait aujourd’hui que <S>==</S>la Terre est ronde<S>==</S>.{"\n"}Porte<S>==</S>feuille<S>==</S>
                </>
              }
              out={
                <>
                  <p>
                    Voici du texte <mark>surligné</mark>.
                  </p>
                  <p>
                    On sait aujourd’hui que <mark>la Terre est ronde</mark>.
                  </p>
                  <p>
                    Porte<mark>feuille</mark>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="b8b7d0b14baa45909f019de6222c1171">
              Combinaison de styles
            </h3>
            <Demo
              src={
                <>
                  Cela <S>{"==//**__~~"}</S>fonctionne aussi<S>{"__~~**//=="}</S>.{"\n"}L’<S>{"**==__"}</S>ordre des symboles<S>{"==**__"}</S> n’a pas d’importance.{"\n"}<S>==</S>Tu peux <S>__</S>entrecroiser<S>==</S> des styles différents<S>__</S>.
                </>
              }
              out={
                <>
                  <p>
                    Cela{" "}
                    <strong>
                      <em>
                        <u>
                          <s>
                            <mark>fonctionne aussi</mark>
                          </s>
                        </u>
                      </em>
                    </strong>
                    .
                  </p>
                  <p>
                    L’
                    <strong>
                      <u>
                        <mark>ordre des symboles</mark>
                      </u>
                    </strong>{" "}
                    n’a pas d’importance.
                  </p>
                  <p>
                    <mark>
                      Tu peux <u>entrecroiser</u>
                    </mark>
                    <u> des styles différents</u>.
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="51bed89c86af4fafba26ea0aed0eb022">
              ❌ Ne fais pas ça
            </h3>
            <p className="pc-md-p">
              Dans les styles de texte, ne laisse pas d’espace entre les
              symboles et le texte qu’ils encadrent.
            </p>
            <Demo
              src={
                <>
                  Voici du <S>**</S> texte en gras<S>**</S>. ❌{"\n"}Voici du <S>//</S>texte en italique <S>//</S>. ❌{"\n"}Un texte <S>{"//**"}</S> vraiment <S>{"**//"}</S> important ❌
                </>
              }
            />
          </div>
        </section>

        {/* ——— II. Titres ——— */}
        <section className="pc-part" aria-label="Titres">
          <PartHead part={PARTS[1]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={
                <>
                  <S>#</S> Titre de niveau 1{"\n"}
                  <S>##</S> Titre de niveau 2{"\n"}
                  <S>###</S> Titre de niveau 3
                </>
              }
              out={
                <>
                  <div className="pc-md-hl1">Titre de niveau 1</div>
                  <div className="pc-md-hl2">Titre de niveau 2</div>
                  <div className="pc-md-hl3">Titre de niveau 3</div>
                </>
              }
            />
          </div>
        </section>

        {/* ——— III. Ligne horizontale ——— */}
        <section className="pc-part" aria-label="Ligne horizontale">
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
          <h2>Une question sur la mise en forme&#8239;?</h2>
          <p className="pc-cta-sub">
            Si tu as des questions, n’hésite pas à nous contacter. 🙂
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              Écris-nous
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>

        {/* ——— Colophon ——— */}
        <section className="pc-md-colophon">
          <p className="pc-finenote">
            Ce document a été rédigé en s’appuyant sur{" "}
            <a href="http://markdownguide.org/">markdownguide.org</a>.
          </p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/guide/markdown/" lang="fr" />

      <GoogleAnalytics />
    </>
  );
}
