import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Spanish Markdown guide — GuideMarkdownEn/Ko's layout with the
// legacy Spanish copy (content/es/guide-markdown.json) reworded into
// neutral Latin American Spanish (tú). The examples follow the Korean
// guide: two Spanish lines per style, the second ("Media**noche**")
// showing that a marker works flush against letters, inside a word — like
// EN "Love**and**peace" and KO "눈이**내리는**밤" — in place of the legacy
// page's "Macarrones**con**queso". Style names follow the desktop app's
// toolbar (Negrita, Cursiva, Subrayado, Tachado, Resaltado, Encabezados,
// Línea horizontal).
// Sections keep their legacy Notion block ids so #deep-links keep working.

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
}

function Demo({ src, out, labels = false }) {
  return (
    <figure className={"pc-md-demo" + (out ? "" : " pc-md-demo-solo")}>
      <div className="pc-md-side pc-md-src">
        {labels && <div className="pc-md-side-label">Si escribes</div>}
        <pre>{src}</pre>
      </div>
      {out && (
        <>
          <div className="pc-md-arrow" aria-hidden="true">
            ‣
          </div>
          <div className="pc-md-side">
            {labels && <div className="pc-md-side-label">Se ve así</div>}
            <div className="pc-md-render">{out}</div>
          </div>
        </>
      )}
    </figure>
  );
}

const PARTS = [
  {
    id: "88e45a95dc8440fe83249fda0081b21c",
    numeral: "I",
    title: "Estilos de texto",
    sample: "**negrita**",
  },
  {
    id: "a80b95da431c45a88d03ab87330f8cc8",
    numeral: "II",
    title: "Encabezados",
    sample: "# encabezado",
  },
  {
    id: "38f83bc7985b4a63a4231bdbaf85bfa1",
    numeral: "III",
    title: "Línea horizontal",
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

export default function GuideMarkdownEs() {
  return (
    <>
      <TopNav home="/es/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Guía</Kicker>
          <h1>Dar formato al texto</h1>
          <p className="pc-hero-sub">
            PenCake usa{" "}
            <a href="https://es.wikipedia.org/wiki/Markdown">Markdown</a> para
            dar formato al texto. Markdown es un lenguaje que te permite agregar
            formato al texto plano mediante símbolos. Con Markdown, dar formato
            es rápido y fácil.
          </p>
          <div className="pc-note pc-md-intro-note">
            <span className="pc-note-emoji" aria-hidden="true">
              💡
            </span>
            <p>
              Para que dar formato sea más flexible e intuitivo, PenCake
              modificó parte de la sintaxis de Markdown de uso común. Por eso,
              la sintaxis de Markdown que verás a continuación solo es
              compatible con PenCake.
            </p>
          </div>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-md-contents">
          <nav className="pc-toc" aria-label="Secciones de la guía">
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

        {/* ——— I. Estilos de texto ——— */}
        <section className="pc-part" aria-label="Estilos de texto">
          <PartHead part={PARTS[0]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub" id="e08c1cdea86e4c87b071b1c7602096a5">
              Negrita
            </h3>
            <Demo
              labels
              src={
                <>
                  Esto es texto en <S>**</S>negrita<S>**</S>.{"\n"}Media<S>**</S>noche<S>**</S>
                </>
              }
              out={
                <>
                  <p>
                    Esto es texto en <strong>negrita</strong>.
                  </p>
                  <p>
                    Media<strong>noche</strong>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="b7e4a3e605774880a5aa6ff85de6ad52">
              Cursiva
            </h3>
            <Demo
              src={
                <>
                  Esto es texto en <S>//</S>cursiva<S>//</S>.{"\n"}Media<S>//</S>noche<S>//</S>
                </>
              }
              out={
                <>
                  <p>
                    Esto es texto en <em>cursiva</em>.
                  </p>
                  <p>
                    Media<em>noche</em>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="8bcfd3d54349469a83915841f7d475fa">
              Negrita y cursiva
            </h3>
            <Demo
              src={
                <>
                  Esto es texto en <S>{"//**"}</S>negrita y cursiva<S>{"**//"}</S>.{"\n"}Este texto es <S>{"**//"}</S>muy importante<S>{"**//"}</S>.{"\n"}Media<S>{"**//"}</S>noche<S>{"//**"}</S>
                </>
              }
              out={
                <>
                  <p>
                    Esto es texto en{" "}
                    <strong>
                      <em>negrita y cursiva</em>
                    </strong>
                    .
                  </p>
                  <p>
                    Este texto es{" "}
                    <strong>
                      <em>muy importante</em>
                    </strong>
                    .
                  </p>
                  <p>
                    Media
                    <strong>
                      <em>noche</em>
                    </strong>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="e24536fa38b648edb4ea708b5ceb88f2">
              Subrayado
            </h3>
            <Demo
              src={
                <>
                  Esto es texto <S>__</S>subrayado<S>__</S>.{"\n"}Media<S>__</S>noche<S>__</S>
                </>
              }
              out={
                <>
                  <p>
                    Esto es texto <u>subrayado</u>.
                  </p>
                  <p>
                    Media<u>noche</u>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="e9b261ac26d74005bf127203d6ebbb19">
              Tachado
            </h3>
            <Demo
              src={
                <>
                  <S>~~</S>La Tierra es plana.<S>~~</S> Hoy sabemos que la Tierra es redonda.{"\n"}Media<S>~~</S>noche<S>~~</S>
                </>
              }
              out={
                <>
                  <p>
                    <s>La Tierra es plana.</s> Hoy sabemos que la Tierra es
                    redonda.
                  </p>
                  <p>
                    Media<s>noche</s>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="d117e67ba5434c61be0099299af39000">
              Resaltado
            </h3>
            <Demo
              src={
                <>
                  Esto es texto <S>==</S>resaltado<S>==</S>.{"\n"}Hoy sabemos que <S>==</S>la Tierra es redonda<S>==</S>.{"\n"}Media<S>==</S>noche<S>==</S>
                </>
              }
              out={
                <>
                  <p>
                    Esto es texto <mark>resaltado</mark>.
                  </p>
                  <p>
                    Hoy sabemos que <mark>la Tierra es redonda</mark>.
                  </p>
                  <p>
                    Media<mark>noche</mark>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="e6c06cfd5feb4743ba348903500c2de0">
              Combinación de estilos
            </h3>
            <Demo
              src={
                <>
                  Esto <S>{"==//**__~~"}</S>también funciona<S>{"__~~**//=="}</S>.{"\n"}El <S>{"**==__"}</S>orden de los símbolos<S>{"==**__"}</S> no importa.{"\n"}<S>==</S>Puedes <S>__</S>entrecruzar<S>==</S> estilos distintos<S>__</S>.
                </>
              }
              out={
                <>
                  <p>
                    Esto{" "}
                    <strong>
                      <em>
                        <u>
                          <s>
                            <mark>también funciona</mark>
                          </s>
                        </u>
                      </em>
                    </strong>
                    .
                  </p>
                  <p>
                    El{" "}
                    <strong>
                      <u>
                        <mark>orden de los símbolos</mark>
                      </u>
                    </strong>{" "}
                    no importa.
                  </p>
                  <p>
                    <mark>
                      Puedes <u>entrecruzar</u>
                    </mark>
                    <u> estilos distintos</u>.
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="a5e39664b1c145d994cd3aefcb9bc77a">
              ❌ No hagas esto
            </h3>
            <p className="pc-md-p">
              En los estilos de texto, no dejes espacios entre los símbolos y
              el texto que encierran.
            </p>
            <Demo
              src={
                <>
                  Esto es texto en <S>**</S> negrita<S>**</S>. ❌{"\n"}Esto es texto en <S>//</S>cursiva <S>//</S>. ❌{"\n"}Un texto <S>{"//**"}</S> muy <S>{"**//"}</S> importante ❌
                </>
              }
            />
          </div>
        </section>

        {/* ——— II. Encabezados ——— */}
        <section className="pc-part" aria-label="Encabezados">
          <PartHead part={PARTS[1]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={
                <>
                  <S>#</S> Encabezado de nivel 1{"\n"}
                  <S>##</S> Encabezado de nivel 2{"\n"}
                  <S>###</S> Encabezado de nivel 3
                </>
              }
              out={
                <>
                  <div className="pc-md-hl1">Encabezado de nivel 1</div>
                  <div className="pc-md-hl2">Encabezado de nivel 2</div>
                  <div className="pc-md-hl3">Encabezado de nivel 3</div>
                </>
              }
            />
          </div>
        </section>

        {/* ——— III. Línea horizontal ——— */}
        <section className="pc-part" aria-label="Línea horizontal">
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
          <h2>¿Tienes preguntas sobre el formato?</h2>
          <p className="pc-cta-sub">
            Si tienes alguna duda, escríbenos cuando quieras. 🙂
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              Escríbenos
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
      <Footer path="/guide/markdown/" lang="es" />

      <GoogleAnalytics />
    </>
  );
}
