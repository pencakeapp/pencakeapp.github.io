import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Spanish privacy policy — PrivacyEn/Ko's layout. The legacy
// Spanish copy (content/es/privacy.json) is reworded into neutral Latin
// American Spanish clause for clause against the Korean policy — same
// clauses, same bold spans, nothing added or dropped — and, like the
// Korean policy, the targeted-ads line names no "third parties". The policy
// itself speaks impersonally of "el usuario"; only the contact box uses tú.
// Sections keep their legacy Notion block ids so #deep-links keep working.

const SECTIONS = [
  {
    id: "dc314f9b06154492a931748deea1cfcf",
    numeral: "I",
    title: "Contenido creado por el usuario",
  },
  {
    id: "a70c3aaa3ee04d479df938434b4aa689",
    numeral: "II",
    title: "Identificador de usuario de Google",
  },
  {
    id: "2f26dbb2c4bb42dfa2c386a7f37b7199",
    numeral: "III",
    title: "Información anonimizada de uso del producto",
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

export default function PrivacyEs() {
  return (
    <>
      <TopNav home="/es/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Tus datos</Kicker>
          <h1>Política de privacidad</h1>
          <p className="pc-hero-sub">
            Este documento es la política de privacidad de PenCake, un servicio
            de Diffathy&nbsp;Inc.
          </p>
          <p className="pc-prv-updated">
            Última actualización: 29 de diciembre de 2020
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-prv-contents">
          <nav className="pc-toc" aria-label="Secciones de la política">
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

        {/* ——— I. Contenido creado por el usuario ——— */}
        <section className="pc-part" aria-label={SECTIONS[0].title}>
          <PartHead section={SECTIONS[0]} />
          <div className="pc-prose">
            <p>
              <strong>
                Todo el contenido que el usuario crea en PenCake se almacena
                únicamente en su propio dispositivo.
              </strong>{" "}
              PenCake no transfiere el contenido creado por el usuario a
              servidores externos ni lo almacena en ellos. PenCake no opera
              ningún servidor propio destinado a almacenar el contenido creado
              por el usuario. Por lo tanto, Diffathy Inc no posee ni recopila el
              contenido creado por el usuario.
            </p>
            <h3 id="01317f1d9f774ab78203770ce712f471">
              Al usar la función de sincronización
            </h3>
            <p>
              Cuando se usa la función de sincronización que ofrece PenCake, el
              contenido creado por el usuario no solo se almacena en el
              dispositivo del usuario,{" "}
              <strong>
                sino también en un almacenamiento en la nube de terceros, dentro
                de la propia cuenta del usuario.
              </strong>{" "}
              El contenido del usuario no se almacena en ningún otro lugar.
            </p>
            <p>
              Si el usuario tiene varios dispositivos y cada uno se conecta para
              sincronizarse con el almacenamiento en la nube de una misma
              cuenta, todos los dispositivos guardarán el mismo contenido del
              usuario.
            </p>
            <p>
              Entre los almacenamientos en la nube que pueden sincronizarse con
              PenCake están iCloud Drive y Google Drive. La política de
              privacidad aplicable a cada almacenamiento en la nube se rige por
              el acuerdo entre cada proveedor del servicio y el usuario.
            </p>
          </div>
        </section>

        {/* ——— II. Identificador de usuario de Google ——— */}
        <section className="pc-part" aria-label={SECTIONS[1].title}>
          <PartHead section={SECTIONS[1]} />
          <div className="pc-prose">
            <p>
              Cuando el usuario inicia sesión en Google Drive para configurar la
              sincronización, Google recopila su identificador de usuario para
              gestionar la autenticación OAuth. La información oficial que
              ofrece Google al respecto puede consultarse en{" "}
              <a href="https://developers.google.com/identity/sign-in/ios/app-privacy">
                este documento
              </a>
              .
            </p>
          </div>
        </section>

        {/* ——— III. Información anonimizada de uso del producto ——— */}
        <section className="pc-part" aria-label={SECTIONS[2].title}>
          <PartHead section={SECTIONS[2]} />
          <div className="pc-prose">
            <p>
              Para mejorar el producto mediante el análisis de las estadísticas
              de usuarios y del uso de las funciones del producto, PenCake
              utiliza{" "}
              <a href="https://firebase.google.com/docs/analytics">
                Firebase Analytics
              </a>
              , un servicio de Google. También utiliza{" "}
              <a href="https://firebase.google.com/docs/crashlytics">
                Firebase Crashlytics
              </a>{" "}
              para analizar los cierres inesperados de la aplicación. Además,
              para la configuración remota del producto, utiliza{" "}
              <a href="https://firebase.google.com/docs/remote-config">
                Firebase Remote Config
              </a>
              . Estos servicios recopilan información anonimizada sobre el uso
              del producto que no está vinculada a la identidad del usuario. No
              utilizamos esta información para ningún fin distinto de los
              descritos anteriormente. Por ejemplo, no utilizamos la información
              recopilada con fines de publicidad dirigida ni la proporcionamos
              para ese fin.
            </p>
            <p>La información que recopila cada servicio es la siguiente.</p>
            <h3 id="f4cc014b0cac4469bab16b5e2ef13bba">
              Información común a todos los servicios
            </h3>
            <p>
              Modelo del dispositivo, sistema operativo, ID de paquete de la
              aplicación, plataforma de desarrollo
            </p>
            <h3 id="2586fc05452e4d9fafbc22eb9ae14449">Firebase Analytics</h3>
            <p>
              Eventos de interacción con el producto, como el inicio de la
              aplicación, su actualización y la duración de la sesión.
            </p>
            <p>
              Identificador de instancia de la aplicación, dirección IP
              anonimizada, etc.
            </p>
            <p>Vendor identifier (iOS), Advertising ID (Android)</p>
            <h3 id="405a25895d9f40c0afff1c0ec77d4a0d">Firebase Crashlytics</h3>
            <p>
              Información relacionada con los fallos de la aplicación (stack
              traces, relevant application state, custom keys, logs)
            </p>
            <h3 id="caaca90a350e45fa8445e4af51c766fd">Firebase Remote Config</h3>
            <p>No se recopila información adicional.</p>
            <p>
              Para más detalles, pueden consultarse los dos documentos de Google
              que aparecen a continuación.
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
          <h2>¿Tienes alguna duda?</h2>
          <p className="pc-cta-sub">
            💁🏻 Si necesitas hacernos una consulta, escríbenos por correo
            electrónico.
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
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/privacy/" lang="es" />

      <GoogleAnalytics />
    </>
  );
}
