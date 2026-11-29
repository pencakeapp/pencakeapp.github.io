import GoogleAnalytics from "@/components/GoogleAnalytics";
import MobileDownloadRedirect from "@/components/MobileDownloadRedirect";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";

// Redesigned Spanish landing page — the same layout and copy as HomeEn,
// rewritten in natural Spanish for a Latin American and Spanish readership
// (the informal "tú" of the app's Spanish locale, the app's terms: historia,
// artículo). The paid plan is "Premium" without an accent: it is a product
// name, like Spotify Premium or YouTube Premium, and the other languages
// keep it unchanged too. Spanish is set in Latin type, so none of the CJK
// phrase-break machinery of the Japanese and Chinese pages is needed.

// 항목마다 .webp 와 .jpg 가 짝으로 존재한다 — 둘 다 `npm run screenshots`
// (scripts/make-screenshots.sh) 가 만든다. 짝이 어긋나지 않도록 확장자는
// 여기에 적지 않는다.
// TODO: 스페인어 스크린샷이 준비될 때까지 영어판(screenshot_N)을 복사한
// 임시 이미지다. Figma 원본을 레포 루트의 temp/es/ 에 두고 site/ 에서
// `npm run screenshots -- -l es -i ../temp/es --install` 을 실행하면
// 같은 이름에 덮어쓴다. (-i 로 언어별 폴더를 지정해야 한다 — 기본 입력
// 폴더 temp/ 에는 다른 언어 원본이 있어 번호가 겹치면 스크립트가 멈춘다.)
const SCREENSHOTS = [
  { base: "/assets/images/appstore/screenshot_1_es", alt: "App PenCake: una lista de diarios, limpia y minimalista" },
  { base: "/assets/images/appstore/screenshot_2_es", alt: "App PenCake: un texto largo de diario en una elegante tipografía con serifas" },
  { base: "/assets/images/appstore/screenshot_3_es", alt: "App PenCake: una página de diario con una foto" },
  { base: "/assets/images/appstore/screenshot_4_es", alt: "App PenCake: el editor sin distracciones" },
  { base: "/assets/images/appstore/screenshot_5_es", alt: "App PenCake: historias que ordenan tus ideas" },
  { base: "/assets/images/appstore/screenshot_6_es", alt: "App PenCake: sincronización entre dispositivos" },
  { base: "/assets/images/appstore/screenshot_7_es", alt: "App PenCake: temas para cada estado de ánimo" },
  { base: "/assets/images/appstore/screenshot_8_es", alt: "App PenCake: fuentes de estilo manuscrito" },
];

const FEATURES = [
  {
    emoji: "🌿",
    title: "Minimalista, pero potente",
    body: "Una interfaz limpia y cuidada que te deja espacio para concentrarte y crear.",
  },
  {
    emoji: "🖋️",
    title: "Escribir sin esfuerzo",
    body: "Abre la app y escribe. Todo responde con fluidez, incluso en los textos más largos.",
  },
  {
    emoji: "📚",
    title: "Ordenado en historias",
    body: "Agrupa los artículos relacionados en historias: un diario, un registro de lecturas, una novela en curso.",
  },
  {
    emoji: "☁️",
    title: "Donde sea, cuando sea",
    body: "Sincronización fluida entre iOS, Android, macOS y Windows. Sigue escribiendo allí donde llegue la inspiración.",
  },
  {
    emoji: "🔒",
    title: "Seguro y privado",
    body: "Guardado automático, historial de versiones, recuperación desde la papelera y bloqueo con Face ID / Touch ID. Lo que escribes es solo tuyo.",
  },
  {
    emoji: "📖",
    title: "Del diario a la novela",
    body: "Markdown, recuento de palabras y caracteres, imágenes y vista previa: para diarios, blogs, novelas y fanfiction.",
  },
];

// Real App Store reviews — excerpted at sentence boundaries and translated
// into Spanish from the original language by us (no Spanish-language review
// in the master set yet). Reviewer nicknames are deliberately left out:
// these are quoted without the writers' consent, so cards carry the
// storefront country, date, and stars instead. Dates follow the app's
// Spanish date format, without the time.
const REVIEWS = [
  {
    title: "Bonita, minimalista y enfocada",
    date: "jue., 18 de ene. de 2024",
    body: "Exploré, descargué y probé un puñado de apps de escritura antes de encontrar esta. Muchas de las otras apps terminan sobrecargadas, tanto en funciones como en estética; PenCake, en cambio, se centra en la belleza propia del texto y de la escritura. Eso te da el espacio para, simplemente, concentrarte en escribir. Es un respiro maravilloso frente a los métodos para captar la atención de la mayoría de las apps actuales. Recomendada al 100\u00a0%.",
    source: "Estados Unidos",
    stars: 5,
  },
  {
    title: "Mi favorita desde hace años",
    date: "vie., 10 de jul. de 2026",
    body: "La uso desde hace casi siete años y, en los últimos, con la versión Premium, sincronizada con mi PC. He probado muchísimas apps, pero esta es, sin duda, mi favorita. Su diseño sencillo y bonito me da muchas ganas de escribir. Y, por supuesto, también funciona muy bien como app de notas. Me encantaría que en una próxima actualización se pudieran reordenar libremente los artículos dentro de una historia.",
    source: "Japón",
    stars: 5,
  },
  {
    title: "¡Una experiencia excelente!",
    date: "lun., 23 de mar. de 2026",
    body: "La interfaz es limpia y bonita, y todo es fácil de usar, así que enseguida creé el hábito de escribir: a menudo me dan ganas de abrir la app. Hacía mucho que quería escribir, pero siempre me ganaba la pereza; escribir aquí da una verdadera sensación de logro.",
    source: "Taiwán",
    stars: 5,
  },
  {
    title: "Excelente",
    date: "jue., 6 de feb. de 2025",
    body: "Me encantan las apps de aspecto limpio. Esta es muy bonita y, aunque parece tan sencilla, tiene muchas funciones. Los menús están bien pensados, y la forma de navegar entre las notas y los gestos de deslizar, que agilizan todo, son muy buenos. Tiene fuentes bonitas, tiene estilo y es práctica. Otra ventaja es la opción de compra de por vida. Vale lo que cuesta.",
    source: "Brasil",
    stars: 5,
  },
  {
    title: "Wunderbar!",
    date: "sáb., 15 de oct. de 2022",
    body: "Buscaba un diseño sobrio y funciones útiles, pero sin excesos, y aquí encontré lo que quería. Esta app está maravillosamente enfocada y, en su sencillez, es simplemente preciosa. ¡Genial!",
    source: "Alemania",
    stars: 5,
  },
  {
    title: "La mejor app",
    date: "sáb., 25 de jul. de 2026",
    body: "De verdad… la uso desde que salió. También fue la primera app en la que gasté dinero, cuando todavía era menor de edad. Nunca me he arrepentido. Escribir me salvó, y hoy sigue siendo mi pasatiempo. Muchísimas gracias por hacer una app así.",
    source: "Corea del Sur",
    stars: 5,
  },
];

const RESOURCES = [
  { emoji: "❓", label: "Preguntas frecuentes", href: "/es/faq/", hint: "→" },
  { emoji: "👩🏻‍💻", label: "Dar formato al texto: guía de Markdown", href: "/es/guide/markdown/", hint: "→" },
  { emoji: "🛡️", label: "Política de privacidad", href: "/es/privacy/", hint: "→" },
  { emoji: "📩", label: "Escríbenos", href: "mailto:pencake.app@gmail.com", hint: "pencake.app@gmail.com" },
];

function Stars({ n }) {
  return (
    <span className="pc-stars" aria-label={`${n} de 5 estrellas`}>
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
        <a className="pc-btn pc-btn-primary" data-download-mobile href="/es/download/mobile/">
          Descargar la app móvil
        </a>
        <a className="pc-btn pc-btn-ghost" href="/es/download/desktop/">
          Descargar para escritorio
        </a>
      </div>
      <p className="pc-platforms">iOS · Android · macOS · Windows</p>
    </>
  );
}

export default function HomeEs() {
  return (
    <>
      <main>
        {/* ——— Hero ——— */}
        <header className="pc-hero">
          <div className="pc-wordmark pc-rise">
            PenCake<span className="pc-cursor">|</span>
          </div>
          <h1 className="pc-rise pc-rise-2">Un espacio minimalista y bello para tus pensamientos.</h1>
          <p className="pc-hero-sub pc-rise pc-rise-3">
            Tu diario, una nota rápida o esa novela que siempre quisiste
            escribir: todo tiene su lugar en PenCake, una app de escritura
            sencilla con 2.8 millones de descargas en todo el mundo desde
            2018.
          </p>
          <div className="pc-rise pc-rise-4">
            <DownloadButtons />
          </div>
        </header>

        {/* ——— Screenshots ——— */}
        <section className="pc-shots-band" aria-label="Capturas de pantalla de la app PenCake">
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
          <p className="pc-shots-hint">Desplázate para ver más →</p>
        </section>

        {/* ——— Why PenCake ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Por qué PenCake</Kicker>
            <h2>Sin desorden ni ruido: solo tú y tu historia.</h2>
            <p className="pc-lead">
              PenCake devuelve la escritura a lo esencial: una página limpia,
              una tipografía elegante y espacio para pensar. Escribir aquí
              resulta tan natural como hacerlo en un libro de verdad.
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
              Algunas funciones —la sincronización automática, la versión de
              escritorio, los temas y las fuentes avanzadas— forman parte de
              PenCake Premium. Por ahora, Markdown admite negrita, cursiva,
              subrayado, tachado, resaltado, encabezados y líneas horizontales.
            </p>
          </div>
        </section>

        {/* ——— Reviews ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Cartas de nuestros usuarios</Kicker>
            <h2>Querido PenCake:</h2>
            <p className="pc-rating">
              <Stars n={5} /> Reseñas de cinco estrellas de todo el mundo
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
          <h2>Tu historia te espera.</h2>
          <p className="pc-cta-sub">
            Descárgala gratis y empieza a escribir en segundos.
          </p>
          <DownloadButtons />
        </section>

        {/* ——— Learn more ——— */}
        <section className="pc-section">
          <div className="pc-container">
            <Kicker>Más información</Kicker>
            <nav className="pc-toc" aria-label="Guías y políticas">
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
      <Footer path="/" lang="es" />

      <GoogleAnalytics />
      <MobileDownloadRedirect lang="es" />
    </>
  );
}
