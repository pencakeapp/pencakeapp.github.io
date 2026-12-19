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
// Part IV (ruby) is new copy with no legacy page behind it, so its anchor
// is the readable #ruby — the same id in every language. Its UI names
// follow the app's own strings.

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

        {/* ——— IV. Ruby ——— */}
        <section className="pc-part" aria-label="Ruby">
          <PartHead part={PARTS[3]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub">Agregar ruby</h3>
            <p className="pc-md-p">
              Puedes poner, en letra pequeña encima de una palabra, su lectura o
              una breve aclaración. Ese texto pequeño se llama ruby. Escribe una
              barra vertical <b className="pc-md-sym">｜</b> seguida del texto
              que llevará el ruby y, justo después, escribe entre{" "}
              <b className="pc-md-sym">《 》</b> el texto que aparecerá encima.
            </p>
            <Demo
              labels
              src={
                <>
                  Estoy aprendiendo <RS base="漢字" ruby="kanji" />.{"\n"}Tres
                  días en <RS base="東京" ruby="Tokio" />
                  {"\n"}Desenvainó{" "}
                  <RS base="la espada sagrada" ruby="Excalibur" />.
                </>
              }
              out={
                <>
                  <p>
                    Estoy aprendiendo <R base="漢字" ruby="kanji" />.
                  </p>
                  <p>
                    Tres días en <R base="東京" ruby="Tokio" />
                  </p>
                  <p>
                    Desenvainó <R base="la espada sagrada" ruby="Excalibur" />.
                  </p>
                </>
              }
            />
            <p className="pc-md-caption">
              El ruby se usa mucho en los textos japoneses; por eso, aquí 漢字
              lleva su lectura japonesa. En chino se lee hànzì y en coreano,
              hanja.
            </p>
            <p className="pc-md-p pc-md-p-after">
              La barra vertical puede ser de ancho completo{" "}
              <b className="pc-md-sym">｜</b> o de medio ancho{" "}
              <b className="pc-md-sym">|</b>.
            </p>

            <h3 className="pc-md-sub">Desde la barra de herramientas</h3>
            <p className="pc-md-p">
              En la fila de la barra de herramientas donde están B, I y U, toca
              el botón <b className="pc-md-sym">⋯</b> del extremo derecho para
              que aparezca el botón de{" "}
              <span className="pc-md-nobr">
                ruby
                <RubyButton />.
              </span>{" "}
              Selecciona un texto y toca el botón de ruby: la selección se
              convierte en <span className="pc-md-sample">｜漢字《》</span> y el
              cursor pasa al interior de <b className="pc-md-sym">《 》</b>.
              Luego escribe el texto que irá encima.
            </p>
            <p className="pc-md-p">
              Si tocas el botón de ruby sin seleccionar texto, se inserta{" "}
              <span className="pc-md-sample">｜《》</span> y el cursor queda
              justo después de&nbsp;<b className="pc-md-sym">｜</b>.
            </p>

            <h3 className="pc-md-sub">Combinar con formato</h3>
            <p className="pc-md-p">
              Para dar formato al ruby, encierra toda la notación ruby entre
              símbolos de formato. Los símbolos de formato escritos dentro de la
              notación no se aplican: aparecen como caracteres normales.
            </p>
            <Demo
              src={
                <>
                  Estoy aprendiendo <S>**</S>
                  <RS base="漢字" ruby="kanji" />
                  <S>**</S>.{"\n"}Tres días en <S>==</S>
                  <RS base="東京" ruby="Tokio" />
                  <S>==</S>
                </>
              }
              out={
                <>
                  <p>
                    Estoy aprendiendo{" "}
                    <strong>
                      <R base="漢字" ruby="kanji" />
                    </strong>
                    .
                  </p>
                  <p>
                    Tres días en{" "}
                    <mark>
                      <R base="東京" ruby="Tokio" />
                    </mark>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub">❌ No hagas esto</h3>
            <p className="pc-md-p">
              El ruby no aparecerá si omites la barra vertical o si hay un
              espacio justo después de <b className="pc-md-sym">｜</b> o justo
              antes de <b className="pc-md-sym">《</b>. La notación ruby debe ir
              en una sola línea: el texto que lleva el ruby puede tener hasta 20
              caracteres y el ruby, hasta 50.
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
                  Si prefieres no mostrar el ruby, desactiva{" "}
                  <code>Texto ruby</code> en <code>Menú principal</code> &gt;{" "}
                  <code>Configuración</code> &gt; <code>Preferencias</code>. Los
                  símbolos se verán entonces tal como los escribiste.
                </p>
                <p>
                  Los artículos con ruby usan el espaciado entre líneas
                  “Espacioso” en el modo de lectura, aunque hayas elegido
                  “Compacto”.
                </p>
              </div>
            </div>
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
