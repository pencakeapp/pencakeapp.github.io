import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Portuguese Markdown guide — GuideMarkdownEn/Ko's layout with
// the legacy Portuguese copy (content/pt/guide-markdown.json) reworded into
// natural Brazilian Portuguese (você). The examples follow the Korean
// guide: two Portuguese lines per style, the second ("Passa**tempo**")
// showing that a marker works flush against letters, inside a word — like
// EN "Love**and**peace" and KO "눈이**내리는**밤" — in place of the legacy
// page's "Pizza**de**queijo". Style names follow the desktop app's
// toolbar (Negrito, Itálico, Sublinhado, Tachado, Destaque, Títulos,
// Linha horizontal).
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
        {labels && <div className="pc-md-side-label">Você escreve</div>}
        <pre>{src}</pre>
      </div>
      {out && (
        <>
          <div className="pc-md-arrow" aria-hidden="true">
            ‣
          </div>
          <div className="pc-md-side">
            {labels && <div className="pc-md-side-label">Fica assim</div>}
            <div className="pc-md-render">{out}</div>
          </div>
        </>
      )}
    </figure>
  );
}

const PARTS = [
  {
    id: "2b757814ba8749ddbec8c9bbd7a48f08",
    numeral: "I",
    title: "Estilos de texto",
    sample: "**negrito**",
  },
  {
    id: "d553638075864bd2b54a6ea95e044ad2",
    numeral: "II",
    title: "Títulos",
    sample: "# título",
  },
  {
    id: "df0e895cae5f4b1f9076b1b9decff2b3",
    numeral: "III",
    title: "Linha horizontal",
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

export default function GuideMarkdownPt() {
  return (
    <>
      <TopNav home="/pt/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Guia</Kicker>
          <h1>Formatar texto</h1>
          <p className="pc-hero-sub">
            O PenCake usa{" "}
            <a href="https://pt.wikipedia.org/wiki/Markdown">Markdown</a> para
            formatar texto. Markdown é uma linguagem que permite adicionar
            formatação a um texto simples por meio de símbolos. Com o Markdown,
            formatar texto fica rápido e fácil.
          </p>
          <div className="pc-note pc-md-intro-note">
            <span className="pc-note-emoji" aria-hidden="true">
              💡
            </span>
            <p>
              Para deixar a formatação mais flexível e intuitiva, o PenCake
              modificou parte da sintaxe de Markdown mais usada. Por isso, a
              sintaxe de Markdown abaixo só é compatível com o PenCake.
            </p>
          </div>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-md-contents">
          <nav className="pc-toc" aria-label="Seções do guia">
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
            <h3 className="pc-md-sub" id="e3af646043ba499398dd73987b4f7d6c">
              Negrito
            </h3>
            <Demo
              labels
              src={
                <>
                  Este é um <S>**</S>texto em negrito<S>**</S>.{"\n"}Passa<S>**</S>tempo<S>**</S>
                </>
              }
              out={
                <>
                  <p>
                    Este é um <strong>texto em negrito</strong>.
                  </p>
                  <p>
                    Passa<strong>tempo</strong>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="cd86667df459437fa46f80a25a7542b2">
              Itálico
            </h3>
            <Demo
              src={
                <>
                  Este é um <S>//</S>texto em itálico<S>//</S>.{"\n"}Passa<S>//</S>tempo<S>//</S>
                </>
              }
              out={
                <>
                  <p>
                    Este é um <em>texto em itálico</em>.
                  </p>
                  <p>
                    Passa<em>tempo</em>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="44769c1a5c404bfc819b225440ee6178">
              Negrito e itálico
            </h3>
            <Demo
              src={
                <>
                  Este é um texto em <S>{"//**"}</S>negrito e itálico<S>{"**//"}</S>.{"\n"}Este texto é <S>{"**//"}</S>muito importante<S>{"**//"}</S>.{"\n"}Passa<S>{"**//"}</S>tempo<S>{"//**"}</S>
                </>
              }
              out={
                <>
                  <p>
                    Este é um texto em{" "}
                    <strong>
                      <em>negrito e itálico</em>
                    </strong>
                    .
                  </p>
                  <p>
                    Este texto é{" "}
                    <strong>
                      <em>muito importante</em>
                    </strong>
                    .
                  </p>
                  <p>
                    Passa
                    <strong>
                      <em>tempo</em>
                    </strong>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="b85c08103d6a41aa80d2424bd19b72c2">
              Sublinhado
            </h3>
            <Demo
              src={
                <>
                  Este é um <S>__</S>texto sublinhado<S>__</S>.{"\n"}Passa<S>__</S>tempo<S>__</S>
                </>
              }
              out={
                <>
                  <p>
                    Este é um <u>texto sublinhado</u>.
                  </p>
                  <p>
                    Passa<u>tempo</u>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="947a4fe260814f2e96772fc290eca2b6">
              Tachado
            </h3>
            <Demo
              src={
                <>
                  <S>~~</S>A Terra é plana.<S>~~</S> Hoje sabemos que a Terra é redonda.{"\n"}Passa<S>~~</S>tempo<S>~~</S>
                </>
              }
              out={
                <>
                  <p>
                    <s>A Terra é plana.</s> Hoje sabemos que a Terra é redonda.
                  </p>
                  <p>
                    Passa<s>tempo</s>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="cb56aacbafd642ed9ecdeec5808d8fa2">
              Destaque
            </h3>
            <Demo
              src={
                <>
                  Este é um texto <S>==</S>destacado<S>==</S>.{"\n"}Hoje sabemos que <S>==</S>a Terra é redonda<S>==</S>.{"\n"}Passa<S>==</S>tempo<S>==</S>
                </>
              }
              out={
                <>
                  <p>
                    Este é um texto <mark>destacado</mark>.
                  </p>
                  <p>
                    Hoje sabemos que <mark>a Terra é redonda</mark>.
                  </p>
                  <p>
                    Passa<mark>tempo</mark>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="168d74be7f24436eb3b038ee68aed9c0">
              Combinação de estilos
            </h3>
            <Demo
              src={
                <>
                  Isso <S>{"==//**__~~"}</S>também funciona<S>{"__~~**//=="}</S>.{"\n"}A <S>{"**==__"}</S>ordem dos símbolos<S>{"==**__"}</S> não importa.{"\n"}<S>==</S>É possível <S>__</S>intercalar<S>==</S> estilos diferentes<S>__</S>.
                </>
              }
              out={
                <>
                  <p>
                    Isso{" "}
                    <strong>
                      <em>
                        <u>
                          <s>
                            <mark>também funciona</mark>
                          </s>
                        </u>
                      </em>
                    </strong>
                    .
                  </p>
                  <p>
                    A{" "}
                    <strong>
                      <u>
                        <mark>ordem dos símbolos</mark>
                      </u>
                    </strong>{" "}
                    não importa.
                  </p>
                  <p>
                    <mark>
                      É possível <u>intercalar</u>
                    </mark>
                    <u> estilos diferentes</u>.
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="b57a9b64bef84a72874c20ea7b62d3c6">
              ❌ Não faça isso
            </h3>
            <p className="pc-md-p">
              Nos estilos de texto, não deixe espaços entre os símbolos e o
              texto que eles envolvem.
            </p>
            <Demo
              src={
                <>
                  Este é um <S>**</S> texto em negrito<S>**</S>. ❌{"\n"}Este é um <S>//</S>texto em itálico <S>//</S>. ❌{"\n"}Um texto <S>{"//**"}</S> muito <S>{"**//"}</S> importante ❌
                </>
              }
            />
          </div>
        </section>

        {/* ——— II. Títulos ——— */}
        <section className="pc-part" aria-label="Títulos">
          <PartHead part={PARTS[1]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={
                <>
                  <S>#</S> Título de nível 1{"\n"}
                  <S>##</S> Título de nível 2{"\n"}
                  <S>###</S> Título de nível 3
                </>
              }
              out={
                <>
                  <div className="pc-md-hl1">Título de nível 1</div>
                  <div className="pc-md-hl2">Título de nível 2</div>
                  <div className="pc-md-hl3">Título de nível 3</div>
                </>
              }
            />
          </div>
        </section>

        {/* ——— III. Linha horizontal ——— */}
        <section className="pc-part" aria-label="Linha horizontal">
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
            <h3 className="pc-md-sub">Adicionar ruby</h3>
            <p className="pc-md-p">
              Você pode colocar, em letras pequenas acima de uma palavra, a
              leitura dela ou uma breve explicação. Esse texto pequeno se chama
              ruby. Digite uma barra vertical <b className="pc-md-sym">｜</b>{" "}
              seguida do texto que vai receber o ruby e, logo depois, escreva
              entre <b className="pc-md-sym">《 》</b> o texto que vai aparecer
              acima.
            </p>
            <Demo
              labels
              src={
                <>
                  Estou aprendendo <RS base="漢字" ruby="kanji" />.{"\n"}Três
                  dias em <RS base="東京" ruby="Tóquio" />
                  {"\n"}Ela desembainhou a{" "}
                  <RS base="espada sagrada" ruby="Excalibur" />.
                </>
              }
              out={
                <>
                  <p>
                    Estou aprendendo <R base="漢字" ruby="kanji" />.
                  </p>
                  <p>
                    Três dias em <R base="東京" ruby="Tóquio" />
                  </p>
                  <p>
                    Ela desembainhou a{" "}
                    <R base="espada sagrada" ruby="Excalibur" />.
                  </p>
                </>
              }
            />
            <p className="pc-md-caption">
              O ruby é muito usado em textos japoneses; por isso, aqui 漢字
              aparece com a leitura japonesa. Em chinês, lê-se hànzì; em
              coreano, hanja.
            </p>
            <p className="pc-md-p pc-md-p-after">
              A barra vertical pode ser de largura total{" "}
              <b className="pc-md-sym">｜</b> ou de meia largura{" "}
              <b className="pc-md-sym">|</b>.
            </p>

            <h3 className="pc-md-sub">Pela barra de ferramentas</h3>
            <p className="pc-md-p">
              Na linha da barra de ferramentas com B, I e U, toque no botão{" "}
              <b className="pc-md-sym">⋯</b>, na ponta direita, para exibir o
              botão de{" "}
              <span className="pc-md-nobr">
                ruby
                <RubyButton />.
              </span>{" "}
              Selecione um texto e toque no botão de ruby: a seleção vira{" "}
              <span className="pc-md-sample">｜漢字《》</span> e o cursor vai
              para dentro de <b className="pc-md-sym">《 》</b>. Aí é só digitar
              o texto que vai aparecer acima.
            </p>
            <p className="pc-md-p">
              Se você tocar no botão de ruby sem selecionar nenhum texto,{" "}
              <span className="pc-md-sample">｜《》</span> será inserido e o
              cursor ficará logo depois de&nbsp;<b className="pc-md-sym">｜</b>.
            </p>

            <h3 className="pc-md-sub">Combinar com formatação</h3>
            <p className="pc-md-p">
              Para formatar o ruby, coloque toda a notação ruby entre símbolos
              de formatação. Símbolos de formatação escritos dentro da notação
              não são aplicados: aparecem como caracteres comuns.
            </p>
            <Demo
              src={
                <>
                  Estou aprendendo <S>**</S>
                  <RS base="漢字" ruby="kanji" />
                  <S>**</S>.{"\n"}Três dias em <S>==</S>
                  <RS base="東京" ruby="Tóquio" />
                  <S>==</S>
                </>
              }
              out={
                <>
                  <p>
                    Estou aprendendo{" "}
                    <strong>
                      <R base="漢字" ruby="kanji" />
                    </strong>
                    .
                  </p>
                  <p>
                    Três dias em{" "}
                    <mark>
                      <R base="東京" ruby="Tóquio" />
                    </mark>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub">❌ Não faça isso</h3>
            <p className="pc-md-p">
              O ruby não aparece se você omitir a barra vertical ou se houver um
              espaço logo depois de <b className="pc-md-sym">｜</b> ou logo
              antes de <b className="pc-md-sym">《</b>. A notação ruby deve
              ficar em uma única linha: o texto que recebe o ruby pode ter até
              20 caracteres, e o ruby, até 50.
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
                  Se preferir não exibir o ruby, desative{" "}
                  <code>Texto ruby</code> em <code>Menu principal</code> &gt;{" "}
                  <code>Configurações</code> &gt; <code>Preferências</code>. Os
                  símbolos vão aparecer exatamente como você os digitou.
                </p>
                <p>
                  Artigos com ruby usam o espaçamento entre linhas “Espaçoso” no
                  modo de leitura, mesmo que você tenha escolhido “Compacto”.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="pc-cta">
          <h2>Dúvidas sobre a formatação?</h2>
          <p className="pc-cta-sub">
            Se tiver alguma pergunta, fique à vontade para nos escrever. 🙂
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              Fale conosco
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
      <Footer path="/guide/markdown/" lang="pt" />

      <GoogleAnalytics />
    </>
  );
}
