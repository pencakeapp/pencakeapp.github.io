import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned French privacy policy — PrivacyEn/Ko's layout. The legacy
// French copy (content/fr/privacy.json) is reworded into plain standard
// French clause for clause against the Korean policy — same clauses, same
// bold spans, nothing added or dropped — and, like the Korean policy, the
// targeted-ads line names no "third parties". The policy itself speaks
// impersonally of "l'utilisateur"; only the lines addressed to the reader
// (the pointer to Google's documents and the contact box) use tu. The
// Firebase data categories stay in English, as in the Korean policy.
// French typography: a narrow no-break space (&#8239;) before ? and a
// no-break space (&nbsp;) before :, written as entities so no invisible
// character sits in the source.
// Sections keep their legacy Notion block ids so #deep-links keep working
// (the legacy French page reused the English page's block ids).

const SECTIONS = [
  {
    id: "7fe5fd487a89427caad011c1d0597fea",
    numeral: "I",
    title: "Contenu créé par l’utilisateur",
  },
  {
    id: "6ba7cf1d63a74fee81ed9cfce146f5c8",
    numeral: "II",
    title: "Identifiant utilisateur Google",
  },
  {
    id: "2b178af1318a402498db9f8e1c2c7f80",
    numeral: "III",
    title: "Informations anonymisées sur l’utilisation du produit",
  },
];

function PartHead({ section }) {
  return (
    <header className="pc-part-head" id={section.id}>
      <div className="pc-kicker-rule" />
      <h2>
        <span className="pc-part-num">{section.numeral}</span> · {section.title}
      </h2>
    </header>
  );
}

export default function PrivacyFr() {
  return (
    <>
      <TopNav home="/fr/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Tes données</Kicker>
          <h1>Politique de confidentialité</h1>
          <p className="pc-hero-sub">
            Ce document constitue la politique de confidentialité de PenCake,
            un service exploité par Diffathy&nbsp;Inc.
          </p>
          <p className="pc-prv-updated">
            Dernière mise à jour&nbsp;: 29&nbsp;décembre 2020
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-prv-contents">
          <nav className="pc-toc" aria-label="Sections de la politique">
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                <span className="pc-prv-toc-num">{s.numeral}</span>
                <span className="pc-toc-label">{s.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-toc-hint">→</span>
              </a>
            ))}
          </nav>
        </div>

        {/* ——— I. Contenu créé par l’utilisateur ——— */}
        <section className="pc-part" aria-label={SECTIONS[0].title}>
          <PartHead section={SECTIONS[0]} />
          <div className="pc-prose">
            <p>
              <strong>
                Tout le contenu que l’utilisateur crée dans PenCake est stocké
                uniquement sur son propre appareil.
              </strong>{" "}
              PenCake ne transfère pas le contenu créé par l’utilisateur vers
              des serveurs externes et ne l’y stocke pas non plus. PenCake
              n’exploite aucun serveur distinct destiné à stocker le contenu
              créé par l’utilisateur. Par conséquent, Diffathy Inc ne possède ni
              ne collecte le contenu créé par l’utilisateur.
            </p>
            <h3 id="74459fda42894a4699e5a237d11fe8ba">
              Lors de l’utilisation de la fonction de synchronisation
            </h3>
            <p>
              Lorsque la fonction de synchronisation proposée par PenCake est
              utilisée, le contenu créé par l’utilisateur est stocké non
              seulement sur l’appareil de l’utilisateur,{" "}
              <strong>
                mais aussi dans un stockage cloud tiers, sur le propre compte de
                l’utilisateur.
              </strong>{" "}
              Le contenu de l’utilisateur n’est stocké nulle part ailleurs.
            </p>
            <p>
              Si l’utilisateur possède plusieurs appareils et que chacun d’eux
              est connecté, pour la synchronisation, au stockage cloud d’un même
              compte, le même contenu de l’utilisateur est stocké sur tous les
              appareils.
            </p>
            <p>
              Parmi les services de stockage cloud pouvant être synchronisés
              avec PenCake figurent iCloud Drive et Google Drive. La politique
              de confidentialité applicable à chaque service de stockage cloud
              est régie par l’accord conclu entre chaque fournisseur de service
              et l’utilisateur.
            </p>
          </div>
        </section>

        {/* ——— II. Identifiant utilisateur Google ——— */}
        <section className="pc-part" aria-label={SECTIONS[1].title}>
          <PartHead section={SECTIONS[1]} />
          <div className="pc-prose">
            <p>
              Lorsque l’utilisateur se connecte à Google Drive pour configurer
              la synchronisation, Google collecte l’identifiant utilisateur afin
              de gérer l’authentification OAuth. Les indications officielles de
              Google à ce sujet sont disponibles dans{" "}
              <a href="https://developers.google.com/identity/sign-in/ios/app-privacy">
                ce document
              </a>
              .
            </p>
          </div>
        </section>

        {/* ——— III. Informations anonymisées sur l’utilisation du produit ——— */}
        <section className="pc-part" aria-label={SECTIONS[2].title}>
          <PartHead section={SECTIONS[2]} />
          <div className="pc-prose">
            <p>
              Pour améliorer le produit grâce à l’analyse de statistiques sur
              les utilisateurs et sur l’utilisation des fonctions du produit,
              PenCake utilise{" "}
              <a href="https://firebase.google.com/docs/analytics">
                Firebase Analytics
              </a>
              , un service de Google. PenCake utilise également{" "}
              <a href="https://firebase.google.com/docs/crashlytics">
                Firebase Crashlytics
              </a>{" "}
              pour analyser les fermetures anormales de l’application. Enfin,
              la configuration à distance du produit repose sur{" "}
              <a href="https://firebase.google.com/docs/remote-config">
                Firebase Remote Config
              </a>
              . Ces services collectent des informations anonymisées sur
              l’utilisation du produit, qui ne sont pas liées à l’identité de
              l’utilisateur. Nous n’utilisons ces informations à aucune autre
              fin que celles décrites ci-dessus. Par exemple, nous n’utilisons
              pas les informations collectées à des fins de publicité ciblée,
              et nous ne les fournissons pas non plus à cette fin.
            </p>
            <p>Les informations collectées par chaque service sont les suivantes.</p>
            <h3 id="f6f32c881fb643818840cbfcc27ef62d">
              Informations collectées par tous les services
            </h3>
            <p>
              Modèle de l’appareil, système d’exploitation, identifiant du
              bundle de l’application, plateforme de développement
            </p>
            <h3 id="71b5ff8ac3614dae8711d62c5fea41f6">Firebase Analytics</h3>
            <p>
              Événements d’interaction avec le produit, comme le lancement de
              l’application, sa mise à jour et la durée des sessions.
            </p>
            <p>
              Identifiant d’instance de l’application, adresse IP anonymisée,
              etc.
            </p>
            <p>Vendor identifier (iOS), Advertising ID (Android)</p>
            <h3 id="a52adc6a9d304702b7794f03536abbf3">Firebase Crashlytics</h3>
            <p>
              Informations relatives aux plantages de l’application (stack
              traces, relevant application state, custom keys, logs)
            </p>
            <h3 id="5a4fe875af0d460b8d9284d797683515">Firebase Remote Config</h3>
            <p>Aucune information supplémentaire n’est collectée.</p>
            <p>
              Pour plus de détails, consulte les deux documents de Google
              ci-dessous.
            </p>
            <ul>
              <li>
                <a href="https://firebase.google.com/docs/ios/app-store-data-collection">
                  https://firebase.google.com/docs/ios/app-store-data-collection
                </a>
              </li>
              <li>
                <a href="https://support.google.com/analytics/answer/10285841">
                  https://support.google.com/analytics/answer/10285841
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="pc-cta">
          <h2>Une question&#8239;?</h2>
          <p className="pc-cta-sub">
            💁🏻 Si tu as des questions, n’hésite pas à nous contacter par
            e-mail.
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
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/privacy/" lang="fr" />

      <GoogleAnalytics />
    </>
  );
}
