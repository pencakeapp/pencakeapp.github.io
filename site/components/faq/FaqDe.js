import GoogleAnalytics from "@/components/GoogleAnalytics";
import FaqDeepLinks from "@/components/faq/FaqDeepLinks";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned German FAQ — FaqEn's layout and meaning, rewritten from the
// legacy de page (content/de/faq.json, machine-translated, "Sie") into warm,
// plain German (the informal "du" of the app's German locale) with the app's
// own de UI labels (Geschichte, Eintrag, Hauptmenü, Geschichtenliste,
// Papierkorb, Versionsverlauf…). Sections and questions keep the legacy de
// Notion block ids — the German export reused the English page's ids, so
// they match FaqEn — so existing #deep-links continue to work: the app's de
// build links to the Google Drive files question
// (#f6052d5960f44f80a9d203216e2c6b65). German quotation marks are „…“; a
// no-break space (&nbsp; in JSX text) joins a number to "Tage".

function Note({ children }) {
  return (
    <div className="pc-faq-note">
      <span className="pc-faq-note-emoji" aria-hidden="true">
        ⚠️
      </span>
      <p>{children}</p>
    </div>
  );
}

const EMAIL_LINE = (
  <p>
    ✉️ <a href="mailto:pencake.app@gmail.com">pencake.app@gmail.com</a>
  </p>
);

const SECTIONS = [
  {
    id: "9d4304c7231f4ecb90e29942f0ae83ad",
    numeral: "I",
    title: "Allgemeines",
    items: [
      {
        id: "3e6eaae9d0c94152b74454560d5c36f4",
        q: "Können andere sehen, was ich schreibe?",
        a: (
          <p>
            Nein, niemand sonst kann deine Einträge sehen. PenCake lädt deine
            Inhalte auf keinen Server hoch – sie werden nur auf deinem Gerät
            gespeichert. So kannst du alles schreiben, auch ganz Persönliches,
            ohne dir Sorgen zu machen, dass jemand anderes es liest. Das ist
            eine der wichtigsten Eigenschaften von PenCake. Auch wenn du die
            Synchronisierung nutzt, werden deine Dateien nur in deinem eigenen
            Google-Drive- oder iCloud-Konto gespeichert. Niemand sonst hat
            Zugriff darauf, auch wir nicht.
          </p>
        ),
      },
      {
        id: "ed9bf12a61484060ac568091d4e58663",
        q: "Kann ich die App mit demselben Konto auf mehreren Geräten nutzen?",
        a: (
          <p>
            Ja, das geht. Mit der Synchronisierung der App kannst du mehrere
            Geräte über dasselbe Cloud-Speicherkonto verbinden. PenCake
            unterstützt derzeit Google Drive und iCloud. Mit Google Drive
            kannst du auch plattformübergreifend synchronisieren: zwischen
            Android, iOS, Windows und macOS.
          </p>
        ),
      },
      {
        id: "4be845820ec9490b93617301bc91c98c",
        q: "Verliere ich meine Einträge, wenn ich das Handy wechsle oder die App lösche?",
        a: (
          <>
            <p>
              Ja, ohne Synchronisierung gehen alle deine Einträge verloren.
              Denn sie werden auf keinen Server hochgeladen, sondern nur auf
              deinem Gerät gespeichert. Deshalb empfehlen wir dir dringend, die
              Synchronisierung zu aktivieren.
            </p>
            <p>
              Wenn du synchronisierst, werden deine Einträge im Cloud-Speicher
              deiner Wahl gesichert, zum Beispiel in Google Drive. Selbst wenn
              du das Handy wechselst oder die App neu installierst, kannst du
              dann alle deine Einträge wiederherstellen, indem du dich wieder
              mit demselben Cloud-Konto verbindest.
            </p>
            <Note>
              In der kostenlosen Version ist nur die manuelle Synchronisierung
              möglich. Wir empfehlen dir daher, regelmäßig auf die Taste{" "}
              <code>Jetzt synchronisieren</code> zu tippen, damit deine Daten
              aktuell bleiben.
            </Note>
          </>
        ),
      },
      {
        id: "ae5c6615b9944c999f8298954a4e4f40",
        q: "Ich habe meinen Passcode vergessen.",
        a: (
          <>
            <p>Keine Sorge – schreib uns einfach eine E-Mail, dann helfen wir dir, ihn wiederherzustellen.</p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "001fcb85b41b4d6ba812be4328cd437e",
    numeral: "II",
    title: "Nutzung",
    items: [
      {
        id: "ea8493f483de43d4b6426aa4424ffd94",
        q: "Kann ich gelöschte Einträge wiederherstellen?",
        a: (
          <p>
            Ja. Gelöschte Einträge kommen vorübergehend in den Papierkorb und
            können innerhalb von 30&nbsp;Tagen wiederhergestellt werden. Danach
            werden sie endgültig gelöscht. Zum Papierkorb gelangst du so:
            Drücke lange auf die <code>Hauptmenü</code>-Taste,
            um die <code>Geschichtenliste</code> zu öffnen, und tippe dann oben
            rechts auf dem Bildschirm auf die <code>Menü</code>-Taste.
          </p>
        ),
      },
      {
        id: "6006864c1f8d4a9e8e3a88bc7c96d9ae",
        q: "Ich finde den Papierkorb nicht.",
        a: (
          <p>
            Drücke lange auf die <code>Hauptmenü</code>-Taste, um die{" "}
            <code>Geschichtenliste</code> zu öffnen. Tippe dann oben rechts auf
            die <code>Menü</code>-Taste – dort findest du den Papierkorb.
            Gelöschte Einträge bleiben 30&nbsp;Tage im Papierkorb, bevor sie
            endgültig gelöscht werden.
          </p>
        ),
      },
      {
        id: "884e67945f2a431da2ca47c062f5c1c1",
        q: "Ich habe einen Eintrag versehentlich bearbeitet. Kann ich zu einer früheren Version zurückkehren?",
        a: (
          <p>
            Ja. Tippe auf dem <code>Eintragsbildschirm</code> unten rechts auf
            die <code>Menü</code>-Taste, um den <code>Versionsverlauf</code> zu
            öffnen. Dort siehst du alle bisherigen Änderungen am Eintrag und
            kannst bei Bedarf zu einer früheren Version zurückkehren. Der
            Änderungsverlauf wird in der kostenlosen Version 3&nbsp;Tage und in
            der Premium-Version 90&nbsp;Tage gespeichert.
          </p>
        ),
      },
      {
        id: "7705a65e95ef48cf8f02354605b45fdb",
        q: "Kann ich die Sortierung der Einträge ändern?",
        a: (
          <p>
            Ja. Drücke lange auf den Titel einer Geschichte, um die Sortierung
            zu ändern. Derzeit gibt es vier Optionen: nach Titel von A bis Z,
            nach Titel von Z bis A, neueste zuerst und älteste zuerst. Außerdem
            planen wir eine Sortierung nach letzter Bearbeitung und nach
            Nummer. Einträge von Hand anzuordnen ist noch nicht möglich, aber
            wir hoffen, das in einem künftigen Update anzubieten.
          </p>
        ),
      },
      {
        id: "4732421313f04af38721f3fce4fb79f6",
        q: "Kann ich die Reihenfolge der Geschichten ändern?",
        a: (
          <p>
            Ja. Drücke lange auf die <code>Hauptmenü</code>-Taste, um die{" "}
            <code>Geschichtenliste</code> zu öffnen. Drücke dann lange auf den
            Titel einer Geschichte und zieh ihn an die gewünschte Stelle, um
            die Liste nach Belieben zu ordnen.
          </p>
        ),
      },
      {
        id: "3bb1654e8fa541d4aa95dc162c2d2fc1",
        q: "Wie komme ich schnell zu einer bestimmten Geschichte?",
        a: (
          <p>
            Drücke lange auf die <code>Hauptmenü</code>-Taste, um die{" "}
            <code>Geschichtenliste</code> zu öffnen. Tippe dann auf den Titel
            der Geschichte, die du öffnen möchtest. Dort kannst du auch die
            Reihenfolge der Geschichten ändern: Drücke lange auf einen Titel
            und zieh ihn an eine neue Position.
          </p>
        ),
      },
      {
        id: "7d43cf87e1264d76839abb743b9e243d",
        q: "Kann ich Geschichten in Ordnern organisieren?",
        a: (
          <p>
            Ja, PenCake unterstützt Ordner. Drücke lange auf die{" "}
            <code>Hauptmenü</code>-Taste, um die <code>Geschichtenliste</code>{" "}
            zu öffnen. Tippe oben links auf die <code>+</code>-Taste, um einen
            neuen Ordner zu erstellen. Danach kannst du eine Geschichte in den
            Ordner verschieben: Drücke lange auf den Titel der Geschichte und
            zieh ihn unter den Ordner. Tippe auf einen Ordner, um ihn ein- oder
            auszuklappen.
          </p>
        ),
      },
      {
        id: "77c7e2dc521a424a97a2a1ed77fcdd7e",
        q: "Wie kann ich einen Ordner bearbeiten oder löschen?",
        a: <p>Wische den Ordner einfach nach links oder rechts, um ihn zu bearbeiten oder zu löschen.</p>,
      },
      {
        id: "06d7df01fb1b4642bce45038d3384935",
        q: "Wie kann ich eine Geschichte löschen?",
        a: (
          <p>
            Eine Geschichte löschst du über <code>Hauptmenü</code> &gt;{" "}
            <code>Diese Geschichte</code> &gt; <code>Geschichte löschen</code>.
            Alle Einträge der Geschichte werden in den Papierkorb
            verschoben und bleiben dort 30&nbsp;Tage. Danach werden sie
            endgültig gelöscht.
          </p>
        ),
      },
    ],
  },
  {
    id: "c5928561d29146958c50dc4327bc930a",
    numeral: "III",
    title: "Premium wiederherstellen",
    items: [
      {
        id: "26345e7e73684fe9960f61938d896009",
        q: "Wenn ich meinen Kauf wiederherstellen will, wird kein Kaufverlauf gefunden.",
        a: (
          <>
            <p>
              Wenn auf deinem Android-Gerät mehrere Google-Konten eingerichtet
              sind, kann das System manchmal nicht den richtigen Kaufverlauf
              von Google Play abrufen. Entferne in diesem Fall vorübergehend
              alle Konten außer dem, mit dem du Premium gekauft hast, und
              versuche die Wiederherstellung dann erneut. Wir entschuldigen uns
              für die Unannehmlichkeiten. Das Problem hängt damit zusammen, wie
              Google Play mit mehreren Konten umgeht. 🙏
            </p>
            <p>
              Wenn du von Android auf das iPhone umsteigst (oder umgekehrt),
              beachte bitte, dass sich Käufe nicht zwischen den Plattformen
              übertragen lassen, da die App-Stores unterschiedlich sind. Wenn
              du aber synchronisierst, kannst du Premium auch auf dem neuen
              Gerät nutzen, ohne es noch einmal zu kaufen.
            </p>
          </>
        ),
      },
      {
        id: "5727cbaccd894c9fbef68f7dc3eba25f",
        q: "Ich habe Premium gekauft. Muss ich es für jedes Gerät noch einmal kaufen?",
        a: (
          <>
            <p>
              Nein. Wenn du die Synchronisierung der App nutzt, wird neben
              deinen Einträgen auch dein Premium-Status synchronisiert.
              Verbindest du dein aktuelles Gerät per Synchronisierung mit einem
              weiteren, kannst du Premium auf all deinen Geräten nutzen, ohne es
              noch einmal zu kaufen.
            </p>
            <p>
              Auch ohne Synchronisierung kannst du deinen Premium-Kauf
              wiederherstellen, ohne noch einmal zu bezahlen – von einem
              Android-Gerät auf ein anderes oder von einem Apple-Gerät auf ein
              anderes. Öffne dazu <code>Menü</code> &gt;{" "}
              <code>Einstellungen</code> &gt; <code>Premium</code> und tippe
              oben rechts auf die Taste <code>Wiederherstellen</code>.
            </p>
          </>
        ),
      },
      {
        id: "f403f6cd04b147d290554dc4cd812de7",
        q: "Ich habe Premium auf einem Android-Gerät gekauft. Muss ich es auf dem iPhone noch einmal kaufen?",
        a: (
          <>
            <p>
              Nein. Wenn du die Synchronisierung der App nutzt, bleiben dir
              sowohl deine Einträge als auch dein Premium-Status erhalten.
              Verbindest du dein aktuelles Gerät per Synchronisierung mit dem
              neuen, kannst du Premium auf allen Plattformen nutzen, ohne es
              noch einmal zu kaufen. Hast du dein altes Gerät allerdings schon
              weggegeben, ohne zu synchronisieren, lassen sich Käufe nicht
              zwischen den Plattformen übertragen, da die App-Stores
              unterschiedlich sind. Schreib uns in diesem Fall bitte eine
              E-Mail, dann helfen wir dir weiter.
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
      {
        id: "e40902ffa83e445a91e25d202af0bc07",
        q: "Ich habe Premium auf dem iPhone gekauft. Muss ich es auf einem Android-Gerät noch einmal kaufen?",
        a: (
          <>
            <p>
              Nein. Wenn du die Synchronisierung der App nutzt, bleiben dir
              sowohl deine Einträge als auch dein Premium-Status erhalten.
              Verbindest du dein aktuelles Gerät per Synchronisierung mit dem
              neuen, kannst du Premium auf allen Plattformen nutzen, ohne es
              noch einmal zu kaufen. Hast du dein altes Gerät allerdings schon
              weggegeben, ohne zu synchronisieren, lassen sich Käufe nicht
              zwischen den Plattformen übertragen, da die App-Stores
              unterschiedlich sind. Schreib uns in diesem Fall bitte eine
              E-Mail, dann helfen wir dir weiter.
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "a5a50884547d4f5eb0e872666dfb6d29",
    numeral: "IV",
    title: "Synchronisierung",
    items: [
      {
        id: "078a22a774684838a0d37fd5af37656b",
        q: "Die Synchronisierung mit iCloud scheint nicht zu funktionieren. Was kann ich tun?",
        a: (
          <>
            <p>
              Die Synchronisierung mit iCloud wird vollständig von iOS
              gesteuert, auch das Hoch- und Herunterladen der Dateien. Leider
              kommt es vor, dass iOS diese Übertragungen verzögert oder sogar
              anhält. Da die App darauf keinen Einfluss hat, kann die
              Synchronisierung verzögert wirken oder hängen bleiben.
            </p>
            <p>Wir entschuldigen uns für die Unannehmlichkeiten. Das kannst du versuchen:</p>
            <ol>
              <li>
                Öffne auf deinem Gerät die iCloud-Einstellungen, deaktiviere
                iCloud Drive, warte ein paar Sekunden und aktiviere es dann
                wieder.
              </li>
              <li>
                Öffne die App „Dateien“ und prüfe, ob deine übrigen Dateien in
                iCloud Drive angezeigt werden.
              </li>
              <li>
                Wenn alles normal aussieht, warte ein paar Minuten und versuche
                dann erneut, in der PenCake-App zu synchronisieren.
              </li>
            </ol>
            <p>
              Wenn dir eine stabilere Synchronisierung wichtig ist, empfehlen
              wir Google Drive. Anders als bei iCloud steuert die App bei Google
              Drive das Hoch- und Herunterladen der Dateien selbst, daher tritt
              dieses Problem dort nicht auf. Außerdem kannst du mit Google Drive
              nicht nur zwischen iOS und Android synchronisieren, sondern sogar
              mit Windows-PCs.
            </p>
          </>
        ),
      },
      {
        id: "f6052d5960f44f80a9d203216e2c6b65",
        q: "Ich habe mit Google Drive synchronisiert, sehe dort aber keine Dateien. Warum?",
        a: (
          <>
            <p>
              Die mit Google Drive synchronisierten Daten werden im{" "}
              <code>App-Datenordner</code> gespeichert, einem verborgenen
              Bereich in deinem Google Drive. Die Dateien selbst kannst du nicht
              sehen, wohl aber, wie viel Speicherplatz sie belegen.
            </p>
            <p>
              Wir speichern deine Daten in diesem Ordner und nicht im
              üblichen <code>Benutzerordner</code>, um sie zu schützen: Im
              Benutzerordner könnten sie versehentlich gelöscht oder verändert
              werden.
            </p>
            <p>
              Mit der{" "}
              <a href="/de/download/desktop/">Desktop-Version von PenCake</a>{" "}
              kannst du Einträge direkt am Computer schreiben und bearbeiten.
            </p>
          </>
        ),
      },
      {
        id: "b426de7b41b64df78c013b6ca99813f0",
        q: "Wie kann ich die Größe der mit Google Drive synchronisierten Daten prüfen?",
        a: (
          <>
            <ol>
              <li>
                Öffne Google Drive im Browser auf deinem Computer:{" "}
                <a href="https://drive.google.com/">https://drive.google.com/</a>
              </li>
              <li>
                Klicke oben rechts auf das Symbol ⚙️ <code>Einstellungen</code>.
              </li>
              <li>
                Wähle <code>Einstellungen</code> &gt;{" "}
                <code>Apps verwalten</code>.
              </li>
              <li>Du siehst eine Liste der Apps, die den App-Datenordner nutzen.</li>
              <li>Unter PenCake wird angezeigt, wie viel Speicherplatz die Daten belegen.</li>
            </ol>
            <Note>
              <strong>ACHTUNG:</strong> Wenn du hier auf{" "}
              <code>Verborgene App-Daten löschen</code> klickst, werden alle
              synchronisierten Daten endgültig gelöscht!
            </Note>
          </>
        ),
      },
      {
        id: "1babefd5663c4d10ade889a399fb87bb",
        q: "Ich bekomme den Fehler [403] storageQuotaExceeded. Was bedeutet das?",
        a: (
          <p>
            Dieser Fehler bedeutet, dass die Synchronisierung nicht fortgesetzt
            werden kann, weil dein Google Drive voll ist. Wie viel Speicherplatz
            du gerade belegst, siehst du auf der{" "}
            <a href="https://myaccount.google.com/">Seite deines Google-Kontos</a>.
            Beachte, dass sich alle Google-Dienste (etwa Gmail, Google Fotos und
            Drive) denselben Speicherplatz teilen.
          </p>
        ),
      },
      {
        id: "025e3bfb40a54a418e6a3f3def0a01a0",
        q: "Kann ich zwischen iPhone und Android synchronisieren?",
        a: (
          <p>
            Ja. Wenn du mit Google Drive synchronisierst, funktioniert das
            sowohl auf dem iPhone als auch auf Android-Geräten. iCloud ist
            dagegen nur auf Apple-Geräten verfügbar und lässt sich daher nicht
            für die Synchronisierung mit Android nutzen.
          </p>
        ),
      },
    ],
  },
  {
    id: "1bcb2acb5dd040d8a7c43a8ab9bebcdb",
    numeral: "V",
    title: "Pläne für die Zukunft",
    items: [
      {
        id: "1f4c495fba834a5ebfad53edcedfb4d1",
        q: "Ist eine Version für PC oder Mac geplant?",
        a: (
          <>
            <p>
              Ja – die Desktop-Version von PenCake ist schon verfügbar! Du
              kannst sie <a href="/de/download/desktop/">hier</a> herunterladen.
            </p>
            <p>
              Bitte beachte, dass es sich noch um eine Vorabversion handelt,
              nicht um die endgültige Version. Manche Funktionen sind daher
              vielleicht noch nicht vollständig umgesetzt. Außerdem ist die
              Desktop-Version Premium vorbehalten, in der kostenlosen Version
              kannst du sie aber mit eingeschränkten Funktionen ausprobieren.
            </p>
          </>
        ),
      },
      {
        id: "79ebd8aa2d914a87b144f8f8c838750d",
        q: "Es ist umständlich, dass es keine Suche innerhalb eines Eintrags gibt. Kommt diese Funktion noch?",
        a: (
          <p>
            Das verstehen wir – es kann frustrierend sein, dass es noch keine
            Suche innerhalb eines Eintrags gibt. Wir ziehen eine solche Suche
            ernsthaft als eine der nächsten großen Funktionen in Betracht und
            geben unser Bestes, sie so bald wie möglich anzubieten.
          </p>
        ),
      },
      {
        id: "5501df8ea3ce4faa9f73e73042996bf4",
        q: "Ich hätte gern Formatierungen wie Fett, Kursiv, Schriftgröße, Farbe und Hervorhebung.",
        a: (
          <>
            <p>
              Formatierungen wie Fett, Kursiv und Hervorhebung gibt es bereits.
              Im Editor findest du direkt über der Tastatur eine
              Formatierungsleiste. Wische sie einmal zur Seite, um die
              Formatierungsoptionen einzublenden.
            </p>
            <p>
              PenCake nutzt{" "}
              <a href="https://de.wikipedia.org/wiki/Markdown">Markdown</a> zur
              Formatierung. Unterstützt werden derzeit fetter, kursiver,
              unterstrichener, durchgestrichener und hervorgehobener Text sowie
              Überschriften und horizontale Linien. Textfarben werden noch
              nicht unterstützt, wir überlegen aber ernsthaft, sie künftig
              hinzuzufügen.
            </p>
          </>
        ),
      },
      {
        id: "730b8ef869c5446792fa154e9202c97d",
        q: "Ich wünsche mir, die Reihenfolge der Einträge frei ändern zu können.",
        a: (
          <p>
            Wir planen, künftig eine Funktion hinzuzufügen, mit der du Einträge
            frei anordnen kannst. Bis dahin kannst du die Reihenfolge selbst
            steuern, indem du das Datum deiner Einträge anpasst (bei
            chronologischer Sortierung). Alternativ kannst du Nummern wie 01,
            02 usw. an den Anfang jedes Titels setzen – bei Sortierung nach
            Titel erscheinen die Einträge dann in der gewünschten Reihenfolge.
          </p>
        ),
      },
    ],
  },
];

export default function FaqDe() {
  return (
    <>
      <TopNav home="/de/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Hilfe</Kicker>
          <h1>Häufige Fragen</h1>
          <p className="pc-hero-sub">
            Alles zu Datenschutz, täglicher Nutzung, Premium und
            Synchronisierung – beantwortet von den Menschen, die PenCake
            entwickeln.
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-faq-contents">
          <nav className="pc-toc" aria-label="Abschnitte der häufigen Fragen">
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                <span className="pc-faq-toc-num">{s.numeral}</span>
                <span className="pc-toc-label">{s.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-toc-hint">{s.items.length} Fragen</span>
              </a>
            ))}
          </nav>
        </div>

        {/* ——— Q&A ——— */}
        {SECTIONS.map((s) => (
          <section className="pc-faq-part" key={s.id} aria-label={s.title}>
            <header className="pc-faq-part-head" id={s.id}>
              <div className="pc-kicker-rule" />
              <h2>
                <span className="pc-faq-part-num">{s.numeral}</span> · {s.title}
              </h2>
            </header>
            <div className="pc-faq-list">
              {s.items.map((item) => (
                <details className="pc-faq-item" id={item.id} key={item.id}>
                  <summary>
                    <span className="pc-faq-tri" aria-hidden="true" />
                    <h3>{item.q}</h3>
                  </summary>
                  <div className="pc-faq-a">{item.a}</div>
                </details>
              ))}
            </div>
          </section>
        ))}

        {/* ——— Contact ——— */}
        <section className="pc-cta">
          <h2>Noch Fragen?</h2>
          <p className="pc-cta-sub">
            Wir helfen dir gern – schreib uns jederzeit eine E-Mail. 😊
          </p>
          <div className="pc-actions">
            <a className="pc-btn pc-btn-primary" href="mailto:pencake.app@gmail.com">
              Schreib uns
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/faq/" lang="de" />

      <GoogleAnalytics />
      <FaqDeepLinks />
    </>
  );
}
