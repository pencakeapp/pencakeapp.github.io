import GoogleAnalytics from "@/components/GoogleAnalytics";
import MobileDownloadRedirect from "@/components/MobileDownloadRedirect";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";

// Redesigned German landing page — the same layout and copy as HomeEn,
// rewritten in natural German (the informal "du" of the app's German
// locale, the app's terms: Geschichte, Eintrag, Themen, Schriftarten,
// Premium). German quotation marks are „…“; a no-break space joins a number
// to "%" or "Millionen" (\u00a0 in JS strings, &nbsp; in JSX text). German is
// set in Latin type, so none of the CJK phrase-break machinery of the
// Japanese and Chinese pages is needed.

// 항목마다 .webp 와 .jpg 가 짝으로 존재한다 — 둘 다 `npm run screenshots`
// (scripts/make-screenshots.sh) 가 만든다. 짝이 어긋나지 않도록 확장자는
// 여기에 적지 않는다.
// TODO: 독일어 스크린샷이 준비될 때까지 영어판(screenshot_N)을 복사한
// 임시 이미지다. Figma 원본을 레포 루트의 temp/de/ 에 두고 site/ 에서
// `npm run screenshots -- -l de -i ../temp/de --install` 을 실행하면
// 같은 이름에 덮어쓴다. (-i 로 언어별 폴더를 지정해야 한다 — 기본 입력
// 폴더 temp/ 에는 다른 언어 원본이 있어 번호가 겹치면 스크립트가 멈춘다.)
const SCREENSHOTS = [
  { base: "/assets/images/appstore/screenshot_1_de", alt: "PenCake-App – eine schlichte, minimalistische Tagebuchliste" },
  { base: "/assets/images/appstore/screenshot_2_de", alt: "PenCake-App – ein langer Tagebucheintrag in eleganter Serifenschrift" },
  { base: "/assets/images/appstore/screenshot_3_de", alt: "PenCake-App – ein Tagebucheintrag mit Foto" },
  { base: "/assets/images/appstore/screenshot_4_de", alt: "PenCake-App – der ablenkungsfreie Editor" },
  { base: "/assets/images/appstore/screenshot_5_de", alt: "PenCake-App – Geschichten, die deine Gedanken ordnen" },
  { base: "/assets/images/appstore/screenshot_6_de", alt: "PenCake-App – Synchronisierung zwischen Geräten" },
  { base: "/assets/images/appstore/screenshot_7_de", alt: "PenCake-App – Themen für jede Stimmung" },
  { base: "/assets/images/appstore/screenshot_8_de", alt: "PenCake-App – Schriftarten im Handschrift-Stil" },
];

const FEATURES = [
  {
    emoji: "🌿",
    title: "Minimalistisch und doch stark",
    body: "Eine klare, sorgfältig gestaltete Oberfläche, die Raum für Konzentration und Kreativität lässt.",
  },
  {
    emoji: "🖋️",
    title: "Mühelos schreiben",
    body: "App öffnen und losschreiben. Alles bleibt flüssig und reaktionsschnell, auch bei sehr langen Texten.",
  },
  {
    emoji: "📚",
    title: "In Geschichten geordnet",
    body: "Fasse zusammengehörige Einträge zu Geschichten zusammen: ein Tagebuch, ein Lesetagebuch, ein Roman in Arbeit.",
  },
  {
    emoji: "☁️",
    title: "Überall und jederzeit",
    body: "Nahtlose Synchronisierung zwischen iOS, Android, macOS und Windows. Schreib weiter, wo immer dich die Inspiration packt.",
  },
  {
    emoji: "🔒",
    title: "Sicher und privat",
    body: "Automatisches Speichern, Versionsverlauf, Wiederherstellen aus dem Papierkorb und Sperre per Face ID / Touch ID. Deine Worte gehören dir.",
  },
  {
    emoji: "📖",
    title: "Vom Tagebuch bis zum Roman",
    body: "Markdown, Wort- und Zeichenzählung, Bilder und Vorschau – für Tagebücher, Blogs, Romane und Fanfiction.",
  },
];

// Real App Store reviews — excerpted at sentence boundaries. The German
// review is quoted in its original wording, unedited; the others are
// translated into German from their original language by us. Reviewer
// nicknames are deliberately left out: these are quoted without the
// writers' consent, so cards carry the storefront country, date, and stars
// instead. Dates follow the app's German date format, without the time.
const REVIEWS = [
  {
    title: "Schön, minimalistisch und fokussiert",
    date: "Do., 18. Jan. 2024",
    body: "Ich habe eine Handvoll Schreib-Apps angeschaut, heruntergeladen und ausprobiert, bevor ich diese gefunden habe. Viele andere Apps werden mit der Zeit überladen – bei den Funktionen wie bei der Optik. PenCake dagegen konzentriert sich auf die ureigene Schönheit von Text und Schreiben. So bleibt Raum, um einfach nur zu schreiben. Eine wunderbare, willkommene Pause von den Methoden, mit denen die meisten Apps heute um Aufmerksamkeit buhlen. 100\u00a0% empfehlenswert.",
    source: "USA",
    stars: 5,
  },
  {
    title: "Seit Jahren mein Favorit",
    date: "Fr., 10. Juli 2026",
    body: "Ich nutze die App seit fast sieben Jahren, in den letzten Jahren mit der Premium-Version, synchronisiert mit meinem PC. Ich habe viele Apps ausprobiert, aber diese mag ich mit Abstand am liebsten. Das schlichte, schöne Design macht richtig Lust aufs Schreiben. Und natürlich taugt sie auch hervorragend als Notiz-App. Ich würde mich freuen, wenn ein künftiges Update es erlaubt, die Einträge innerhalb einer Geschichte frei umzusortieren.",
    source: "Japan",
    stars: 5,
  },
  {
    title: "Eine großartige Erfahrung!",
    date: "Mo., 23. März 2026",
    body: "Die Oberfläche ist schlicht und schön, und alles ist leicht zu bedienen. So habe ich mir das Schreiben schnell angewöhnt – oft habe ich einfach Lust, die App zu öffnen. Ich wollte schon lange schreiben, war aber immer zu faul; hier zu schreiben gibt mir ein echtes Erfolgserlebnis.",
    source: "Taiwan",
    stars: 5,
  },
  {
    title: "Großartig",
    date: "Do., 6. Feb. 2025",
    body: "Ich liebe Apps mit aufgeräumtem Look. Diese hier ist sehr schön und hat, obwohl sie so schlicht wirkt, viele Funktionen. Die Menüs sind durchdacht, und die Art, zwischen den Notizen zu navigieren, sowie die Wischgesten, die alles beschleunigen, sind sehr gut. Schöne Schriftarten, stilvoll und praktisch. Ein weiterer Vorteil ist die Möglichkeit eines Einmalkaufs auf Lebenszeit. Die App ist ihren Preis wert.",
    source: "Brasilien",
    stars: 5,
  },
  {
    title: "Wunderbar!",
    date: "Sa., 15. Okt. 2022",
    body: "Auf der Suche nach einem schlichten Design, sowie sinnvollen, aber nicht zu überladenen Funktionen, bin ich hier fündig geworden. Die App ist einfach wunderbar fokussiert und in ihrer Einfachheit schlicht wunderschön. Genial!",
    source: "Deutschland",
    stars: 5,
  },
  {
    title: "Die beste App",
    date: "Sa., 25. Juli 2026",
    body: "Ehrlich … ich nutze sie, seit es sie gibt. Es war auch die erste App, für die ich Geld ausgegeben habe – damals war ich noch minderjährig. Ich habe es nie bereut. Das Schreiben hat mich gerettet, und bis heute ist es mein Hobby. Vielen Dank, dass ihr so eine App gemacht habt.",
    source: "Südkorea",
    stars: 5,
  },
];

const RESOURCES = [
  { emoji: "❓", label: "Häufige Fragen", href: "/de/faq/", hint: "→" },
  { emoji: "👩🏻‍💻", label: "Text formatieren: Markdown-Anleitung", href: "/de/guide/markdown/", hint: "→" },
  { emoji: "🛡️", label: "Datenschutzerklärung", href: "/de/privacy/", hint: "→" },
  { emoji: "📩", label: "Schreib uns", href: "mailto:pencake.app@gmail.com", hint: "pencake.app@gmail.com" },
];

function Stars({ n }) {
  return (
    <span className="pc-stars" aria-label={`${n} von 5 Sternen`}>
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
        <a className="pc-btn pc-btn-primary" data-download-mobile href="/de/download/mobile/">
          Mobile-App laden
        </a>
        <a className="pc-btn pc-btn-ghost" href="/de/download/desktop/">
          Für den Desktop laden
        </a>
      </div>
      <p className="pc-platforms">iOS · Android · macOS · Windows</p>
    </>
  );
}

export default function HomeDe() {
  return (
    <>
      <main>
        {/* ——— Hero ——— */}
        <header className="pc-hero">
          <div className="pc-wordmark pc-rise">
            PenCake<span className="pc-cursor">|</span>
          </div>
          <h1 className="pc-rise pc-rise-2">Ein wunderbar schlichter Ort für deine Gedanken.</h1>
          <p className="pc-hero-sub pc-rise pc-rise-3">
            Tagebucheinträge, schnelle Notizen oder der Roman, den du schon
            immer schreiben wolltest: Für all das ist Platz in PenCake, einer
            schlichten Schreib-App, die seit 2018 weltweit 2,8&nbsp;Millionen
            Mal heruntergeladen wurde.
          </p>
          <div className="pc-rise pc-rise-4">
            <DownloadButtons />
          </div>
        </header>

        {/* ——— Screenshots ——— */}
        <section className="pc-shots-band" aria-label="Screenshots der PenCake-App">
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
          <p className="pc-shots-hint">Zum Durchblättern scrollen →</p>
        </section>

        {/* ——— Why PenCake ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Warum PenCake</Kicker>
            <h2>Kein Durcheinander, kein Lärm – nur du und deine Geschichte.</h2>
            <p className="pc-lead">
              PenCake reduziert das Schreiben auf das Wesentliche: eine leere
              Seite, elegante Typografie und Raum zum Nachdenken. Hier zu
              schreiben fühlt sich so natürlich an wie das Schreiben in einem
              echten Buch.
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
              Einige Funktionen – automatische Synchronisierung, die
              Desktop-Version, Themen und erweiterte Schriftarten – gehören zu
              PenCake Premium. Markdown unterstützt derzeit fetten, kursiven,
              unterstrichenen, durchgestrichenen und hervorgehobenen Text sowie
              Überschriften und horizontale Linien.
            </p>
          </div>
        </section>

        {/* ——— Reviews ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Briefe aus der Community</Kicker>
            <h2>Liebes PenCake,</h2>
            <p className="pc-rating">
              <Stars n={5} /> Fünf-Sterne-Bewertungen aus aller Welt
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
          <h2>Deine Geschichte wartet.</h2>
          <p className="pc-cta-sub">
            Lade PenCake kostenlos herunter und fang in Sekunden an zu
            schreiben.
          </p>
          <DownloadButtons />
        </section>

        {/* ——— Learn more ——— */}
        <section className="pc-section">
          <div className="pc-container">
            <Kicker>Mehr erfahren</Kicker>
            <nav className="pc-toc" aria-label="Anleitungen und Richtlinien">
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
      <Footer path="/" lang="de" />

      <GoogleAnalytics />
      <MobileDownloadRedirect lang="de" />
    </>
  );
}
