import GoogleAnalytics from "@/components/GoogleAnalytics";
import MobileDownloadRedirect from "@/components/MobileDownloadRedirect";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";

// Redesigned Portuguese landing page — the same layout and copy as HomeEn,
// rewritten in natural Brazilian Portuguese (the informal "você" of the
// app's pt-br locale, the app's terms: história, artigo, Premium). The
// legacy /pt/ pages are Brazilian Portuguese too. Portuguese is set in
// Latin type, so none of the CJK phrase-break machinery of the Japanese and
// Chinese pages is needed.

// 항목마다 .webp 와 .jpg 가 짝으로 존재한다 — 둘 다 `npm run screenshots`
// (scripts/make-screenshots.sh) 가 만든다. 짝이 어긋나지 않도록 확장자는
// 여기에 적지 않는다.
// TODO: 포르투갈어 스크린샷이 준비될 때까지 영어판(screenshot_N)을 복사한
// 임시 이미지다. Figma 원본을 레포 루트의 temp/pt/ 에 두고 site/ 에서
// `npm run screenshots -- -l pt -i ../temp/pt --install` 을 실행하면
// 같은 이름에 덮어쓴다. (-i 로 언어별 폴더를 지정해야 한다 — 기본 입력
// 폴더 temp/ 에는 다른 언어 원본이 있어 번호가 겹치면 스크립트가 멈춘다.)
const SCREENSHOTS = [
  { base: "/assets/images/appstore/screenshot_1_pt", alt: "App PenCake: uma lista de diários limpa e minimalista" },
  { base: "/assets/images/appstore/screenshot_2_pt", alt: "App PenCake: um longo texto de diário em uma elegante tipografia serifada" },
  { base: "/assets/images/appstore/screenshot_3_pt", alt: "App PenCake: uma página de diário com uma foto" },
  { base: "/assets/images/appstore/screenshot_4_pt", alt: "App PenCake: o editor sem distrações" },
  { base: "/assets/images/appstore/screenshot_5_pt", alt: "App PenCake: histórias que organizam suas ideias" },
  { base: "/assets/images/appstore/screenshot_6_pt", alt: "App PenCake: sincronização entre dispositivos" },
  { base: "/assets/images/appstore/screenshot_7_pt", alt: "App PenCake: temas para cada humor" },
  { base: "/assets/images/appstore/screenshot_8_pt", alt: "App PenCake: fontes em estilo manuscrito" },
];

const FEATURES = [
  {
    emoji: "🌿",
    title: "Minimalista, mas poderoso",
    body: "Uma interface limpa e cuidadosamente refinada, que abre espaço para o foco e a criatividade.",
  },
  {
    emoji: "🖋️",
    title: "Escrever sem esforço",
    body: "Abra e escreva. Tudo responde com fluidez, mesmo nos textos mais longos.",
  },
  {
    emoji: "📚",
    title: "Organizado em histórias",
    body: "Reúna artigos relacionados em histórias: um diário, um registro de leituras, um romance em andamento.",
  },
  {
    emoji: "☁️",
    title: "Onde e quando quiser",
    body: "Sincronização contínua entre iOS, Android, macOS e Windows. Continue escrevendo onde a inspiração aparecer.",
  },
  {
    emoji: "🔒",
    title: "Seguro e privado",
    body: "Salvamento automático, histórico de versões, recuperação da lixeira e bloqueio com Face ID / Touch ID. O que você escreve é só seu.",
  },
  {
    emoji: "📖",
    title: "Do diário ao romance",
    body: "Markdown, contagem de palavras e caracteres, imagens e pré-visualização: para diários, blogs, romances e fanfics.",
  },
];

// Real App Store reviews — excerpted at sentence boundaries. The Brazilian
// review is quoted in its original Portuguese, unedited; the others are
// translated into Portuguese from their original language by us. Reviewer
// nicknames are deliberately left out: these are quoted without the
// writers' consent, so cards carry the storefront country, date, and stars
// instead. Dates take the app's pt-br layout without the time, but spelled
// the Brazilian way — weekday and month in lowercase, the month abbreviation
// with a period (the app's older moment locale capitalizes them).
const REVIEWS = [
  {
    title: "Bonito, minimalista e focado",
    date: "qui, 18 de jan. de 2024",
    body: "Explorei, baixei e testei vários apps de escrita antes de encontrar este. Muitos dos outros apps acabam sobrecarregados, tanto em recursos quanto em estética; já o PenCake se concentra na beleza própria do texto e da escrita. Isso dá a você espaço para simplesmente se concentrar em escrever. É uma pausa maravilhosa e muito bem-vinda diante dos métodos para prender a atenção da maioria dos apps de hoje. Recomendo 100%.",
    source: "Estados Unidos",
    stars: 5,
  },
  {
    title: "Meu favorito há anos",
    date: "sex, 10 de jul. de 2026",
    body: "Uso este app há quase sete anos; nos últimos anos, com a versão Premium, sincronizada com o meu PC. Já testei muitos apps, mas este é, de longe, o meu favorito. O design simples e bonito me dá muita vontade de escrever. E, claro, também funciona muito bem como app de notas. Eu ficaria feliz se uma próxima atualização permitisse reordenar livremente os artigos dentro de uma história.",
    source: "Japão",
    stars: 5,
  },
  {
    title: "Uma experiência excelente!",
    date: "seg, 23 de mar. de 2026",
    body: "A interface é limpa e bonita, e tudo é fácil de usar, então logo criei o hábito de escrever: muitas vezes me dá vontade de abrir o app. Fazia tempo que eu queria escrever, mas a preguiça sempre vencia; escrever aqui dá uma verdadeira sensação de conquista.",
    source: "Taiwan",
    stars: 5,
  },
  {
    title: "Ótimo",
    date: "qui, 6 de fev. de 2025",
    body: "Adoro esses aplicativos com visual limpo. Este é muito bonito e ao mesmo tempo que parece tão simples, tem muitos recursos. Os menus são bem pensados, o modo de navegar pelas notas e os comandos de arrasto para agilizar são muito bons. Tem belas fontes, tem estilo e é prático. Outra vantagem é a possibilidade da compra vitalícia. O preço compensa.",
    source: "Brasil",
    stars: 5,
  },
  {
    title: "Wunderbar!",
    date: "sáb, 15 de out. de 2022",
    body: "Eu procurava um design sóbrio e recursos úteis, mas sem exageros, e encontrei aqui o que queria. O app é maravilhosamente focado e, em sua simplicidade, simplesmente lindo. Genial!",
    source: "Alemanha",
    stars: 5,
  },
  {
    title: "O melhor app",
    date: "sáb, 25 de jul. de 2026",
    body: "Sério… uso desde o lançamento. Também foi o primeiro app em que gastei dinheiro, quando ainda era menor de idade. Nunca me arrependi. A escrita me salvou, e até hoje escrever é o meu hobby. Agradeço muito por terem criado um app assim.",
    source: "Coreia do Sul",
    stars: 5,
  },
];

const RESOURCES = [
  { emoji: "❓", label: "Perguntas frequentes", href: "/pt/faq/", hint: "→" },
  { emoji: "👩🏻‍💻", label: "Formatar texto: guia de Markdown", href: "/pt/guide/markdown/", hint: "→" },
  { emoji: "🛡️", label: "Política de privacidade", href: "/pt/privacy/", hint: "→" },
  { emoji: "📩", label: "Fale conosco", href: "mailto:pencake.app@gmail.com", hint: "pencake.app@gmail.com" },
];

function Stars({ n }) {
  return (
    <span className="pc-stars" aria-label={`${n} de 5 estrelas`}>
      {"★".repeat(n)}
      {"☆".repeat(5 - n)}
    </span>
  );
}

function DownloadButtons() {
  return (
    <>
      <div className="pc-actions">
        {/* data attribute, not an id: this block is rendered twice
            (hero + closing CTA), and MobileDownloadRedirect has to reach
            both of them. */}
        <a className="pc-btn pc-btn-primary" data-download-mobile href="/pt/download/mobile/">
          Baixar o app para celular
        </a>
        <a className="pc-btn pc-btn-ghost" href="/pt/download/desktop/">
          Baixar para desktop
        </a>
      </div>
      <p className="pc-platforms">iOS · Android · macOS · Windows</p>
    </>
  );
}

export default function HomePt() {
  return (
    <>
      <main>
        {/* ——— Hero ——— */}
        <header className="pc-hero">
          <div className="pc-wordmark pc-rise">
            PenCake<span className="pc-cursor">|</span>
          </div>
          <h1 className="pc-rise pc-rise-2">Um espaço bonito e minimalista para seus pensamentos.</h1>
          <p className="pc-hero-sub pc-rise pc-rise-3">
            Seu diário, uma anotação rápida ou aquele romance que você sempre
            quis escrever: tudo tem lugar no PenCake, um app de escrita
            simples com 2,8 milhões de downloads no mundo todo desde 2018.
          </p>
          <div className="pc-rise pc-rise-4">
            <DownloadButtons />
          </div>
        </header>

        {/* ——— Screenshots ——— */}
        <section className="pc-shots-band" aria-label="Capturas de tela do app PenCake">
          <div className="pc-shots">
            {SCREENSHOTS.map((shot, i) => (
              <figure className="pc-shot" key={shot.base}>
                <picture>
                  <source srcSet={`${shot.base}.webp`} type="image/webp" />
                  <img
                    src={`${shot.base}.jpg`}
                    alt={shot.alt}
                    width="828"
                    height="1534"
                    loading={i < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </picture>
              </figure>
            ))}
          </div>
          <p className="pc-shots-hint">Role para ver mais →</p>
        </section>

        {/* ——— Why PenCake ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Por que o PenCake</Kicker>
            <h2>Sem bagunça, sem ruído: só você e sua história.</h2>
            <p className="pc-lead">
              O PenCake leva a escrita de volta ao essencial: uma página limpa,
              uma tipografia elegante e espaço para pensar. Escrever aqui é tão
              natural quanto escrever em um livro de verdade.
            </p>
            <div className="pc-features">
              {FEATURES.map((f) => (
                <div className="pc-feature" key={f.title}>
                  <div className="pc-feature-emoji" aria-hidden="true">
                    {f.emoji}
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
            <p className="pc-finenote">
              Alguns recursos — sincronização automática, versão desktop, temas
              e fontes avançadas — fazem parte do PenCake Premium. Por enquanto,
              o Markdown oferece suporte a negrito, itálico, sublinhado,
              tachado, destaque, títulos e linhas horizontais.
            </p>
          </div>
        </section>

        {/* ——— Reviews ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Cartas de quem escreve</Kicker>
            <h2>Querido PenCake,</h2>
            <p className="pc-rating">
              <Stars n={5} /> Avaliações cinco estrelas do mundo todo
            </p>
            <div className="pc-reviews">
              {REVIEWS.map((r) => (
                <article className="pc-review" key={r.title}>
                  <h3>{r.title}</h3>
                  <div className="pc-review-date">{r.date}</div>
                  <p>{r.body}</p>
                  <div className="pc-review-meta">
                    <span className="pc-review-author">{r.source}</span>
                    <Stars n={r.stars} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Sua história está esperando.</h2>
          <p className="pc-cta-sub">Baixe grátis e comece a escrever em segundos.</p>
          <DownloadButtons />
        </section>

        {/* ——— Learn more ——— */}
        <section className="pc-section">
          <div className="pc-container">
            <Kicker>Saiba mais</Kicker>
            <nav className="pc-toc" aria-label="Guias e políticas">
              {RESOURCES.map((r) => (
                <a href={r.href} key={r.label}>
                  <span className="pc-toc-emoji" aria-hidden="true">
                    {r.emoji}
                  </span>
                  <span className="pc-toc-label">{r.label}</span>
                  <span className="pc-toc-leader" />
                  <span className="pc-toc-hint">{r.hint}</span>
                </a>
              ))}
            </nav>
          </div>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/" lang="pt" />

      <GoogleAnalytics />
      <MobileDownloadRedirect lang="pt" />
    </>
  );
}
