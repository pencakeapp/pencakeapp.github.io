import GoogleAnalytics from "@/components/GoogleAnalytics";
import MobileDownloadRedirect from "@/components/MobileDownloadRedirect";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";

// Redesigned French landing page — the same layout and copy as HomeEn,
// rewritten in natural French (the informal "tu" of the app's French style
// guide, the app's terms: histoire, écrit, Premium). French typography: a
// narrow no-break space (U+202F) before ; ! ? and %, a no-break space
// (U+00A0) before :, written as escapes in JS strings and as &#8239; /
// &nbsp; in JSX text so no invisible character sits in the source.
// French is set in Latin type, so none of the CJK phrase-break machinery
// of the Japanese and Chinese pages is needed.

// 항목마다 .webp 와 .jpg 가 짝으로 존재한다 — 둘 다 `npm run screenshots`
// (scripts/make-screenshots.sh) 가 만든다. 짝이 어긋나지 않도록 확장자는
// 여기에 적지 않는다.
// TODO: 프랑스어 스크린샷이 준비될 때까지 영어판(screenshot_N)을 복사한
// 임시 이미지다. Figma 원본을 레포 루트의 temp/fr/ 에 두고 site/ 에서
// `npm run screenshots -- -l fr -i ../temp/fr --install` 을 실행하면
// 같은 이름에 덮어쓴다. (-i 로 언어별 폴더를 지정해야 한다 — 기본 입력
// 폴더 temp/ 에는 다른 언어 원본이 있어 번호가 겹치면 스크립트가 멈춘다.)
const SCREENSHOTS = [
  { base: "/assets/images/appstore/screenshot_1_fr", alt: "Appli PenCake — la liste d’un journal, épurée et minimaliste" },
  { base: "/assets/images/appstore/screenshot_2_fr", alt: "Appli PenCake — un long texte de journal dans une élégante typographie à empattements" },
  { base: "/assets/images/appstore/screenshot_3_fr", alt: "Appli PenCake — une page de journal avec une photo" },
  { base: "/assets/images/appstore/screenshot_4_fr", alt: "Appli PenCake — l’éditeur sans distraction" },
  { base: "/assets/images/appstore/screenshot_5_fr", alt: "Appli PenCake — des histoires pour organiser tes idées" },
  { base: "/assets/images/appstore/screenshot_6_fr", alt: "Appli PenCake — la synchronisation entre appareils" },
  { base: "/assets/images/appstore/screenshot_7_fr", alt: "Appli PenCake — des thèmes pour chaque humeur" },
  { base: "/assets/images/appstore/screenshot_8_fr", alt: "Appli PenCake — des polices de style manuscrit" },
];

const FEATURES = [
  {
    emoji: "🌿",
    title: "Minimaliste, mais puissant",
    body: "Une interface épurée et soignée, qui laisse toute la place à la concentration et à la créativité.",
  },
  {
    emoji: "🖋️",
    title: "Écrire sans effort",
    body: "Ouvre l’appli et écris. Tout reste fluide et réactif, même dans les textes les plus longs.",
  },
  {
    emoji: "📚",
    title: "Organisé en histoires",
    body: "Regroupe les écrits qui vont ensemble en histoires\u00a0: un journal, un carnet de lectures, un roman en cours.",
  },
  {
    emoji: "☁️",
    title: "Partout, à tout moment",
    body: "Synchronisation fluide entre iOS, Android, macOS et Windows. Continue d’écrire là où l’inspiration te trouve.",
  },
  {
    emoji: "🔒",
    title: "Sûr et confidentiel",
    body: "Enregistrement automatique, historique des versions, récupération depuis la corbeille et verrouillage par Face ID / Touch ID. Tes mots restent les tiens.",
  },
  {
    emoji: "📖",
    title: "Du journal au roman",
    body: "Markdown, nombre de mots et de caractères, images et aperçu\u00a0: pour les journaux, les blogs, les romans et la fanfiction.",
  },
];

// Real App Store reviews — excerpted at sentence boundaries and translated
// into French from the original language by us (no French-language review
// in the master set yet). Reviewer nicknames are deliberately left out:
// these are quoted without the writers' consent, so cards carry the
// storefront country, date, and stars instead. The translations avoid
// gendered first-person forms the originals don't reveal. Dates follow the
// app's French date format, without the time.
const REVIEWS = [
  {
    title: "Belle, minimaliste et centrée sur l’essentiel",
    date: "jeu. 18 janv. 2024",
    body: "J’ai parcouru, téléchargé et essayé plusieurs applis d’écriture avant de trouver celle-ci. Beaucoup d’autres finissent surchargées, en fonctionnalités comme en apparence\u202f; PenCake, au contraire, se concentre sur la beauté propre du texte et de l’écriture. On a ainsi toute la place pour se concentrer, tout simplement, sur l’écriture. C’est une pause merveilleuse et bienvenue face aux méthodes qui accaparent l’attention dans la plupart des applis actuelles. Recommandée à 100\u202f%.",
    source: "États-Unis",
    stars: 5,
  },
  {
    title: "Ma préférée depuis des années",
    date: "ven. 10 juil. 2026",
    body: "Je l’utilise depuis près de sept ans et, ces dernières années, avec la version Premium, synchronisée avec mon PC. J’ai essayé énormément d’applis, mais c’est de loin ma préférée. Son design simple et beau me donne vraiment envie d’écrire. Et bien sûr, elle fait aussi une excellente appli de notes. J’aimerais beaucoup qu’une prochaine mise à jour permette de réorganiser librement les écrits au sein d’une histoire.",
    source: "Japon",
    stars: 5,
  },
  {
    title: "Une excellente expérience\u202f!",
    date: "lun. 23 mars 2026",
    body: "L’interface est épurée et belle, et tout est simple à utiliser, alors j’ai vite pris l’habitude d’écrire\u00a0: j’ai souvent envie d’ouvrir l’appli. Ça faisait longtemps que je voulais écrire, mais la paresse l’emportait toujours\u202f; écrire ici procure un vrai sentiment d’accomplissement.",
    source: "Taïwan",
    stars: 5,
  },
  {
    title: "Excellent",
    date: "jeu. 6 févr. 2025",
    body: "J’adore les applis au look épuré. Celle-ci est très belle et, tout en ayant l’air si simple, elle a beaucoup de fonctionnalités. Les menus sont bien pensés, et la façon de naviguer entre les notes ainsi que les gestes de balayage, qui accélèrent tout, sont très réussis. Elle a de belles polices, du style, et elle est pratique. Autre avantage\u00a0: la possibilité d’un achat à vie. Elle vaut largement son prix.",
    source: "Brésil",
    stars: 5,
  },
  {
    title: "Wunderbar!",
    date: "sam. 15 oct. 2022",
    body: "Je cherchais un design sobre et des fonctions utiles, sans surcharge, et j’ai trouvé mon bonheur ici. L’appli est merveilleusement centrée sur l’essentiel et, dans sa simplicité, tout simplement magnifique. Génial\u202f!",
    source: "Allemagne",
    stars: 5,
  },
  {
    title: "La meilleure appli",
    date: "sam. 25 juil. 2026",
    body: "Vraiment… je l’utilise depuis sa sortie. C’est aussi la première appli pour laquelle j’ai dépensé de l’argent, quand j’étais encore ado. Je ne l’ai jamais regretté. L’écriture a été mon salut, et aujourd’hui encore, écrire est mon passe-temps. Merci infiniment d’avoir créé une appli comme celle-ci.",
    source: "Corée du Sud",
    stars: 5,
  },
];

const RESOURCES = [
  { emoji: "❓", label: "Questions fréquentes", href: "/fr/faq/", hint: "→" },
  { emoji: "👩🏻‍💻", label: "Mettre en forme le texte\u00a0: guide Markdown", href: "/fr/guide/markdown/", hint: "→" },
  { emoji: "🛡️", label: "Politique de confidentialité", href: "/fr/privacy/", hint: "→" },
  { emoji: "📩", label: "Écris-nous", href: "mailto:pencake.app@gmail.com", hint: "pencake.app@gmail.com" },
];

function Stars({ n }) {
  return (
    <span className="pc-stars" aria-label={`${n} étoiles sur 5`}>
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
        <a className="pc-btn pc-btn-primary" data-download-mobile href="/fr/download/mobile/">
          Télécharger l’appli mobile
        </a>
        <a className="pc-btn pc-btn-ghost" href="/fr/download/desktop/">
          Télécharger pour ordinateur
        </a>
      </div>
      <p className="pc-platforms">iOS · Android · macOS · Windows</p>
    </>
  );
}

export default function HomeFr() {
  return (
    <>
      <main>
        {/* ——— Hero ——— */}
        <header className="pc-hero">
          <div className="pc-wordmark pc-rise">
            PenCake<span className="pc-cursor">|</span>
          </div>
          <h1 className="pc-rise pc-rise-2">Un espace minimaliste et élégant pour tes pensées.</h1>
          <p className="pc-hero-sub pc-rise pc-rise-3">
            Ton journal, une note prise en passant ou ce roman que tu as
            toujours voulu écrire&nbsp;: tout a sa place dans PenCake, une
            appli d’écriture simple, téléchargée 2,8&nbsp;millions de fois dans
            le monde depuis 2018.
          </p>
          <div className="pc-rise pc-rise-4">
            <DownloadButtons />
          </div>
        </header>

        {/* ——— Screenshots ——— */}
        <section className="pc-shots-band" aria-label="Captures d’écran de l’appli PenCake">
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
          <p className="pc-shots-hint">Fais défiler pour en voir plus →</p>
        </section>

        {/* ——— Why PenCake ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Pourquoi PenCake</Kicker>
            <h2>Ni désordre ni bruit&nbsp;: juste toi et ton histoire.</h2>
            <p className="pc-lead">
              PenCake ramène l’écriture à l’essentiel&nbsp;: une page nette, une
              typographie élégante et de l’espace pour réfléchir. Écrire ici est
              aussi naturel qu’écrire dans un vrai livre.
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
              Certaines fonctionnalités — la synchronisation automatique, la
              version ordinateur, les thèmes et les polices avancées — font
              partie de PenCake Premium. Pour l’instant, le Markdown prend en
              charge le gras, l’italique, le souligné, le barré, le surlignage,
              les titres et les lignes horizontales.
            </p>
          </div>
        </section>

        {/* ——— Reviews ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Lettres de nos utilisateurs</Kicker>
            <h2>Cher PenCake,</h2>
            <p className="pc-rating">
              <Stars n={5} /> Des avis cinq étoiles du monde entier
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
          <h2>Ton histoire t’attend.</h2>
          <p className="pc-cta-sub">
            Télécharge PenCake gratuitement et commence à écrire en quelques
            secondes.
          </p>
          <DownloadButtons />
        </section>

        {/* ——— Learn more ——— */}
        <section className="pc-section">
          <div className="pc-container">
            <Kicker>En savoir plus</Kicker>
            <nav className="pc-toc" aria-label="Guides et politiques">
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
      <Footer path="/" lang="fr" />

      <GoogleAnalytics />
      <MobileDownloadRedirect lang="fr" />
    </>
  );
}
