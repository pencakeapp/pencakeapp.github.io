import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned German privacy policy — PrivacyEn/Ko's layout. The legacy
// German copy (content/de/privacy.json) is reworded into plain standard
// German clause for clause against the Korean policy — same clauses, same
// bold spans, nothing added or dropped — and, like the Korean policy, the
// targeted-ads line names no "third parties" ("zu diesem Zweck"). The
// policy itself speaks of users in the third person, in neutral wording
// ("Nutzende"; "der Nutzerin bzw. dem Nutzer" for the agreement with each
// cloud provider); only the lines addressed to the reader (the pointer to
// Google's articles and the contact box) use du. The Firebase data
// categories stay in English, as in the Korean policy.
// "Datenschutzerklärung" is one 20-letter word that is a few pixels wider
// than a 320px screen at the hero size, so the h1 carries a soft hyphen
// (&shy;): it breaks as "Datenschutz-/erklärung" only where it must.
// Sections keep their legacy Notion block ids so #deep-links keep working
// (the legacy German page reused the English page's block ids).

const SECTIONS = [
  {
    id: "7fe5fd487a89427caad011c1d0597fea",
    numeral: "I",
    title: "Von Nutzenden erstellte Inhalte",
  },
  {
    id: "6ba7cf1d63a74fee81ed9cfce146f5c8",
    numeral: "II",
    title: "Google-Benutzerkennung",
  },
  {
    id: "2b178af1318a402498db9f8e1c2c7f80",
    numeral: "III",
    title: "Anonymisierte Informationen zur Produktnutzung",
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

export default function PrivacyDe() {
  return (
    <>
      <TopNav home="/de/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Deine Daten</Kicker>
          <h1>Datenschutz&shy;erklärung</h1>
          <p className="pc-hero-sub">
            Dieses Dokument ist die Datenschutzerklärung von PenCake, einem
            Dienst der Diffathy&nbsp;Inc.
          </p>
          <p className="pc-prv-updated">
            Zuletzt aktualisiert: 29.&nbsp;Dezember 2020
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-prv-contents">
          <nav className="pc-toc" aria-label="Abschnitte der Datenschutzerklärung">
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

        {/* ——— I. Von Nutzenden erstellte Inhalte ——— */}
        <section className="pc-part" aria-label={SECTIONS[0].title}>
          <PartHead section={SECTIONS[0]} />
          <div className="pc-prose">
            <p>
              <strong>
                Alle Inhalte, die Nutzende in PenCake erstellen, werden
                ausschließlich auf ihrem eigenen Gerät gespeichert.
              </strong>{" "}
              PenCake überträgt von Nutzenden erstellte Inhalte nicht an
              externe Server und speichert sie dort auch nicht. PenCake betreibt
              keinen eigenen Server, um von Nutzenden erstellte Inhalte zu
              speichern. Daher besitzt oder sammelt Diffathy&nbsp;Inc. keine von
              Nutzenden erstellten Inhalte.
            </p>
            <h3 id="74459fda42894a4699e5a237d11fe8ba">
              Bei Nutzung der Synchronisierung
            </h3>
            <p>
              Wenn die von PenCake angebotene Synchronisierung genutzt wird,
              werden die von Nutzenden erstellten Inhalte nicht nur auf ihrem
              Gerät gespeichert,{" "}
              <strong>
                sondern auch im Cloud-Speicher eines Drittanbieters – im
                eigenen Konto der Nutzenden.
              </strong>{" "}
              Nirgendwo sonst werden Inhalte der Nutzenden gespeichert.
            </p>
            <p>
              Wenn Nutzende mehrere Geräte haben und jedes davon zur
              Synchronisierung mit dem Cloud-Speicher desselben Kontos verbunden
              ist, werden auf allen Geräten dieselben Inhalte gespeichert.
            </p>
            <p>
              Zu den Cloud-Speichern, die sich mit PenCake synchronisieren
              lassen, gehören iCloud Drive und Google Drive. Für jeden
              Cloud-Speicher richtet sich die Datenschutzerklärung nach der
              Vereinbarung zwischen dem jeweiligen Anbieter und der Nutzerin
              bzw. dem Nutzer.
            </p>
          </div>
        </section>

        {/* ——— II. Google-Benutzerkennung ——— */}
        <section className="pc-part" aria-label={SECTIONS[1].title}>
          <PartHead section={SECTIONS[1]} />
          <div className="pc-prose">
            <p>
              Wenn sich Nutzende bei Google Drive anmelden, um die
              Synchronisierung einzurichten, erfasst Google zur Verwaltung der
              OAuth-Authentifizierung die Benutzerkennung. Die offiziellen
              Hinweise von Google dazu finden sich in{" "}
              <a href="https://developers.google.com/identity/sign-in/ios/app-privacy">
                diesem Dokument
              </a>
              .
            </p>
          </div>
        </section>

        {/* ——— III. Anonymisierte Informationen zur Produktnutzung ——— */}
        <section className="pc-part" aria-label={SECTIONS[2].title}>
          <PartHead section={SECTIONS[2]} />
          <div className="pc-prose">
            <p>
              Um das Produkt durch die Analyse von Statistiken zu den Nutzenden
              und zur Nutzung der Produktfunktionen zu verbessern, verwendet
              PenCake{" "}
              <a href="https://firebase.google.com/docs/analytics">
                Firebase Analytics
              </a>
              , einen Dienst von Google. Außerdem verwendet PenCake{" "}
              <a href="https://firebase.google.com/docs/crashlytics">
                Firebase Crashlytics
              </a>
              , um Abstürze der App zu analysieren. Für die Remote-Konfiguration
              des Produkts nutzt PenCake zudem{" "}
              <a href="https://firebase.google.com/docs/remote-config">
                Firebase Remote Config
              </a>
              . Diese Dienste erfassen anonymisierte Informationen zur
              Produktnutzung, die nicht mit der Identität der Nutzenden
              verknüpft sind. Wir verwenden diese Informationen ausschließlich
              für die oben beschriebenen Zwecke. Beispielsweise verwenden wir
              die erfassten Informationen nicht für zielgerichtete Werbung und
              geben sie auch nicht zu diesem Zweck weiter.
            </p>
            <p>Die einzelnen Dienste erfassen die folgenden Informationen.</p>
            <h3 id="f6f32c881fb643818840cbfcc27ef62d">
              Von allen Diensten erfasste Informationen
            </h3>
            <p>
              Gerätemodell, Betriebssystem, App-Bundle-ID, Entwicklungsplattform
            </p>
            <h3 id="71b5ff8ac3614dae8711d62c5fea41f6">Firebase Analytics</h3>
            <p>
              Ereignisse zur Interaktion mit dem Produkt, etwa App-Start,
              App-Update und Sitzungsdauer.
            </p>
            <p>Kennung der App-Instanz, anonymisierte IP-Adresse usw.</p>
            <p>Vendor identifier (iOS), Advertising ID (Android)</p>
            <h3 id="a52adc6a9d304702b7794f03536abbf3">Firebase Crashlytics</h3>
            <p>
              Informationen zu Abstürzen (stack traces, relevant application
              state, custom keys, logs)
            </p>
            <h3 id="5a4fe875af0d460b8d9284d797683515">Firebase Remote Config</h3>
            <p>Es werden keine zusätzlichen Informationen erfasst.</p>
            <p>
              Weitere Einzelheiten findest du in den beiden unten aufgeführten
              Artikeln von Google.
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
          <h2>Noch Fragen?</h2>
          <p className="pc-cta-sub">
            💁🏻 Bei Fragen erreichst du uns per E-Mail.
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
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/privacy/" lang="de" />

      <GoogleAnalytics />
    </>
  );
}
