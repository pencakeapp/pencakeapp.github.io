import GoogleAnalytics from "@/components/GoogleAnalytics";
import FaqDeepLinks from "@/components/faq/FaqDeepLinks";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Spanish FAQ — FaqEn's layout and meaning, rewritten from the
// legacy es page (content/es/faq.json, machine-translated, usted) into warm,
// plain Latin American Spanish (tú) with the app's own es UI labels
// (historia, artículo, Menú principal, Papelera, Historial de versiones…).
// Sections and questions keep the legacy es Notion block ids so existing
// #deep-links continue to work — the app's es build links to the Google
// Drive files question (#cd53bfd85d034a8b8015ad0cf71fa6b2).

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
    id: "d17d1580fab34436973e195198b6d414",
    numeral: "I",
    title: "General",
    items: [
      {
        id: "0952b3dfe4d74f3f80de3ed348ab3a4d",
        q: "¿Alguien más puede ver lo que escribo?",
        a: (
          <p>
            No, nadie más puede ver tus artículos. PenCake no sube tu contenido
            a ningún servidor: se guarda solo en tu dispositivo. Así puedes
            escribir lo que quieras, incluso lo más personal, sin preocuparte
            de que alguien más lo lea. Esta es una de las características más
            importantes de PenCake. Incluso si usas la sincronización, tus
            archivos se guardan solo en tu propia cuenta de Google Drive o
            iCloud. Nadie más tiene acceso a ellos, ni siquiera nosotros.
          </p>
        ),
      },
      {
        id: "c676af5ff82a4c78b3ff357d486df9f6",
        q: "¿Puedo usar la app en varios dispositivos con la misma cuenta?",
        a: (
          <p>
            Sí. Con la función de sincronización de la app, puedes conectar
            varios dispositivos a través de la misma cuenta de almacenamiento
            en la nube. Por ahora, PenCake es compatible con Google Drive e
            iCloud. Si usas Google Drive, puedes sincronizar entre distintas
            plataformas: Android, iOS, Windows y macOS.
          </p>
        ),
      },
      {
        id: "a6c131b508584fcf910409df3c39ad87",
        q: "¿Perderé mis artículos si cambio de teléfono o elimino la app?",
        a: (
          <>
            <p>
              Sí. Si no usas la sincronización, perderás todos tus artículos.
              Esto se debe a que no se suben a ningún servidor: se guardan solo
              en tu dispositivo. Por eso te recomendamos mucho que actives la
              sincronización.
            </p>
            <p>
              Si sincronizas, se guarda una copia de seguridad de tus artículos
              en el almacenamiento en la nube que elijas, como Google Drive.
              Así, aunque cambies de teléfono o reinstales la app, podrás
              restaurar todos tus artículos al volver a conectarte a la misma
              cuenta en la nube.
            </p>
            <Note>
              En la versión gratuita solo está disponible la sincronización
              manual, así que te recomendamos tocar el botón{" "}
              <code>Sincronizar ahora</code> con regularidad para mantener tus
              datos al día.
            </Note>
          </>
        ),
      },
      {
        id: "5590998fd2434e9299e4144da747423a",
        q: "Olvidé mi contraseña.",
        a: (
          <>
            <p>No te preocupes. Escríbenos por correo electrónico y te ayudaremos a recuperarla.</p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "60e2645f51dc4b34afc7e8088ede9b44",
    numeral: "II",
    title: "Cómo se usa",
    items: [
      {
        id: "b8af7fba29f740ebad42657f38773a97",
        q: "¿Puedo restaurar los artículos que eliminé?",
        a: (
          <p>
            Sí. Los artículos eliminados se mueven temporalmente a la Papelera
            y puedes restaurarlos durante 30&nbsp;días. Pasado ese plazo, se
            eliminan definitivamente. Para ver la Papelera, mantén presionado
            el botón del <code>menú principal</code>: se abrirá la{" "}
            <code>lista de historias</code>. Luego, toca el botón de{" "}
            <code>menú</code> en la esquina superior derecha de la pantalla.
          </p>
        ),
      },
      {
        id: "19cbc5c4fdeb4cab9235bcf9a02b0171",
        q: "No encuentro la Papelera.",
        a: (
          <p>
            Para ver la Papelera, mantén presionado el botón del{" "}
            <code>menú principal</code>: se abrirá la{" "}
            <code>lista de historias</code>. Luego, toca el botón de{" "}
            <code>menú</code> en la esquina superior derecha. Los artículos
            eliminados se guardan en la Papelera durante 30&nbsp;días antes de
            eliminarse definitivamente.
          </p>
        ),
      },
      {
        id: "aa5b7a4bb3f648a58481e975bc2a8b84",
        q: "Edité un artículo por error. ¿Puedo volver a una versión anterior?",
        a: (
          <p>
            Sí. Toca el botón de <code>menú</code> en la esquina inferior
            derecha de la <code>pantalla del artículo</code> para abrir el{" "}
            <code>Historial de versiones</code>. Ahí puedes ver todos los
            cambios que ha tenido el artículo y, si lo necesitas, volver a una
            versión anterior. El historial de cambios se conserva durante
            3&nbsp;días en la versión gratuita y 90&nbsp;días en la versión
            Prémium.
          </p>
        ),
      },
      {
        id: "f0f45303b0f34e78b1251355ad75d5d8",
        q: "¿Puedo cambiar cómo se ordenan los artículos?",
        a: (
          <p>
            Sí. Para cambiar el orden, mantén presionado el título de una
            historia. Por ahora hay cuatro opciones: por título de la A a la Z,
            por título de la Z a la A, más recientes primero y más antiguos
            primero. También planeamos añadir el orden por última edición y por
            número. Todavía no es posible reordenar los artículos a mano, pero
            esperamos incluirlo en una próxima actualización.
          </p>
        ),
      },
      {
        id: "b474e300431242b59db16b5da11ecb13",
        q: "¿Puedo cambiar el orden de las historias?",
        a: (
          <p>
            Sí. Mantén presionado el botón del <code>menú principal</code> para
            abrir la <code>lista de historias</code>. Luego, mantén presionado
            el título de una historia y arrástralo para ordenar la lista como
            quieras.
          </p>
        ),
      },
      {
        id: "f2b844b4e2b3419c86b22a033e0fb574",
        q: "¿Cómo puedo ir directamente a una historia?",
        a: (
          <p>
            Mantén presionado el botón del <code>menú principal</code> para
            abrir la <code>lista de historias</code>. Luego, toca el título de
            la historia que quieras abrir. También puedes cambiar el orden de
            las historias: mantén presionado un título y arrástralo a otra
            posición.
          </p>
        ),
      },
      {
        id: "d2d42668b1374a428af2202d5d7590cf",
        q: "¿Puedo organizar las historias en carpetas?",
        a: (
          <p>
            Sí, PenCake tiene carpetas. Mantén presionado el botón del{" "}
            <code>menú principal</code> para abrir la{" "}
            <code>lista de historias</code>. Toca el botón <code>+</code> en la
            esquina superior izquierda para crear una carpeta nueva. Una vez
            creada, puedes mover una historia dentro de ella: mantén presionado
            el título de la historia y arrástralo debajo de la carpeta. Toca
            una carpeta para contraerla o expandirla.
          </p>
        ),
      },
      {
        id: "c8245ed90bf040788d8d399a66689aca",
        q: "¿Cómo puedo editar o eliminar una carpeta?",
        a: <p>Basta con deslizar la carpeta hacia la izquierda o la derecha para editarla o eliminarla.</p>,
      },
      {
        id: "aa1e28c049ef474bbdb83151657b2957",
        q: "¿Cómo puedo eliminar una historia?",
        a: (
          <p>
            Puedes eliminar una historia desde <code>Menú principal</code>{" "}
            &gt; <code>Esta historia</code> &gt;{" "}
            <code>Eliminar historia</code>. Todos los artículos de la historia
            se moverán a la Papelera y se guardarán ahí durante 30&nbsp;días.
            Después, se eliminarán definitivamente.
          </p>
        ),
      },
    ],
  },
  {
    id: "f91d4fecba3149b6a02248f158e8d0ad",
    numeral: "III",
    title: "Restaurar Prémium",
    items: [
      {
        id: "172e4d864b2c42089da59e726e8998bb",
        q: "Al intentar restaurar mi compra, me aparece que no hay historial de compras.",
        a: (
          <>
            <p>
              En Android, si tienes varias cuentas de Google registradas en tu
              dispositivo, es posible que el sistema no logre obtener el
              historial de compra correcto de Google Play. Para solucionarlo,
              quita temporalmente todas las cuentas excepto la que usaste para
              la compra y vuelve a intentar la restauración. Lamentamos las
              molestias. Este problema tiene que ver con la forma en que Google
              Play maneja varias cuentas. 🙏
            </p>
            <p>
              Si cambias de Android a iPhone (o al revés), ten en cuenta que las
              compras no se pueden transferir entre plataformas, porque las
              tiendas de aplicaciones son distintas. Aun así, si usas la
              sincronización, podrás seguir usando Prémium en tu nuevo
              dispositivo sin volver a comprarlo.
            </p>
          </>
        ),
      },
      {
        id: "eac05a6c4ad04aebbb320541e5e94fef",
        q: "Compré Prémium. ¿Tengo que comprarlo otra vez para cada dispositivo?",
        a: (
          <>
            <p>
              No. Si usas la función de sincronización de la app, se sincronizan
              no solo tus artículos, sino también tu estado Prémium. Al vincular
              tu dispositivo actual con otro mediante la sincronización, puedes
              usar Prémium en todos tus dispositivos sin volver a comprarlo.
            </p>
            <p>
              Aunque no uses la sincronización, puedes restaurar Prémium sin
              pagar de nuevo entre dispositivos Android, o entre dispositivos
              Apple, con la función de restaurar compra. Para hacerlo, ve a{" "}
              <code>Menú</code> &gt; <code>Configuración</code> &gt;{" "}
              <code>Prémium</code> y toca el botón <code>Restaurar</code> en la
              esquina superior derecha.
            </p>
          </>
        ),
      },
      {
        id: "02563b61e4a5438ab30d049c3e5bdcf2",
        q: "Compré Prémium en Android. ¿Tengo que comprarlo otra vez en iPhone?",
        a: (
          <>
            <p>
              No. Si usas la función de sincronización de la app, conservas
              tanto tus artículos como tu estado Prémium. Al vincular tu
              dispositivo actual con el nuevo mediante la sincronización, puedes
              usar Prémium en todas las plataformas sin volver a comprarlo. Sin
              embargo, si ya te deshiciste de tu dispositivo anterior sin
              sincronizar, las compras no se pueden transferir entre
              plataformas, porque las tiendas de aplicaciones son distintas. En
              ese caso, escríbenos por correo electrónico y te ayudaremos.
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
      {
        id: "bb18d64f8119409facaf7b676197dc89",
        q: "Compré Prémium en iPhone. ¿Tengo que comprarlo otra vez en Android?",
        a: (
          <>
            <p>
              No. Si usas la función de sincronización de la app, conservas
              tanto tus artículos como tu estado Prémium. Al vincular tu
              dispositivo actual con el nuevo mediante la sincronización, puedes
              usar Prémium en todas las plataformas sin volver a comprarlo. Sin
              embargo, si ya te deshiciste de tu dispositivo anterior sin
              sincronizar, las compras no se pueden transferir entre
              plataformas, porque las tiendas de aplicaciones son distintas. En
              ese caso, escríbenos por correo electrónico y te ayudaremos.
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "60061d0e77c9424ebd982ebe87a0b618",
    numeral: "IV",
    title: "Sincronización",
    items: [
      {
        id: "2e8922dfabf64c798d6e841da1e85f0a",
        q: "La sincronización con iCloud no parece funcionar. ¿Qué puedo hacer?",
        a: (
          <>
            <p>
              iOS gestiona por completo la sincronización con iCloud, incluidas
              las subidas y descargas de archivos. Por desgracia, a veces iOS
              retrasa o incluso pausa estas transferencias. Como la app no
              puede controlarlo, la sincronización puede parecer lenta o
              detenida.
            </p>
            <p>Lamentamos las molestias. Esto es lo que puedes intentar:</p>
            <ol>
              <li>
                Ve a la configuración de iCloud de tu dispositivo, desactiva
                iCloud Drive, espera unos segundos y vuelve a activarlo.
              </li>
              <li>
                Abre la app Archivos y comprueba que puedes ver tus archivos
                habituales en iCloud Drive.
              </li>
              <li>
                Si todo se ve normal, espera unos minutos y vuelve a intentar
                la sincronización en la app PenCake.
              </li>
            </ol>
            <p>
              Si prefieres una sincronización más estable, te recomendamos usar
              Google Drive. A diferencia de iCloud, con Google Drive la app
              gestiona directamente las subidas y descargas, así que este
              problema no ocurre. Además, con Google Drive puedes sincronizar no
              solo entre iOS y Android, sino incluso con equipos Windows.
            </p>
          </>
        ),
      },
      {
        id: "cd53bfd85d034a8b8015ad0cf71fa6b2",
        q: "Sincronicé con Google Drive, pero no veo ningún archivo ahí. ¿Por qué?",
        a: (
          <>
            <p>
              Los datos sincronizados con Google Drive se guardan en la{" "}
              <code>Carpeta de datos de la aplicación</code>, un área oculta
              dentro de tu Google Drive. No puedes ver los archivos
              directamente, pero sí cuánto espacio ocupan.
            </p>
            <p>
              Usamos esta carpeta en lugar de la <code>Carpeta de usuario</code>{" "}
              habitual para proteger tus datos: si se guardaran en la carpeta de
              usuario, podrían borrarse o modificarse por accidente.
            </p>
            <p>
              Con la{" "}
              <a href="/es/download/desktop/">versión de escritorio de PenCake</a>,
              puedes escribir y editar tus artículos directamente en tu PC o
              Mac.
            </p>
          </>
        ),
      },
      {
        id: "ab0cc3c2b79d46f89fe49fc19b914f0e",
        q: "¿Cómo puedo ver cuánto ocupan los datos sincronizados con Google Drive?",
        a: (
          <>
            <ol>
              <li>
                Abre la versión web de Google Drive en tu PC o Mac:{" "}
                <a href="https://drive.google.com/">https://drive.google.com/</a>
              </li>
              <li>
                Haz clic en el ícono ⚙️ <code>Configuración</code> en la esquina
                superior derecha.
              </li>
              <li>
                Selecciona <code>Configuración</code> &gt;{" "}
                <code>Administrar apps</code>.
              </li>
              <li>
                Verás la lista de apps que usan la Carpeta de datos de la
                aplicación.
              </li>
              <li>Debajo de PenCake aparece la cantidad de datos que ocupa.</li>
            </ol>
            <Note>
              <strong>ATENCIÓN:</strong> si aquí haces clic en{" "}
              <code className="pc-code-long">
                Borrar los datos ocultos de la aplicación
              </code>
              , ¡se eliminarán definitivamente todos los datos sincronizados!
            </Note>
          </>
        ),
      },
      {
        id: "fef78c11a75c4118ba7e7635a2aaeee8",
        q: "Me aparece el error [403] storageQuotaExceeded. ¿Qué significa?",
        a: (
          <p>
            Este error significa que la sincronización no puede continuar
            porque tu almacenamiento de Google Drive está lleno. Puedes
            consultar cuánto espacio usas en la{" "}
            <a href="https://myaccount.google.com/">página de tu cuenta de Google</a>.
            Ten en cuenta que todos los servicios de Google (como Gmail, Google
            Fotos y Drive) comparten un mismo espacio de almacenamiento.
          </p>
        ),
      },
      {
        id: "c058881b2d15470da8e017dd3737c2b6",
        q: "¿Puedo sincronizar entre iPhone y Android?",
        a: (
          <p>
            Sí. Si sincronizas con Google Drive, funciona tanto en iPhone como
            en Android. En cambio, iCloud solo está disponible en dispositivos
            Apple, así que no se puede usar para sincronizar con Android.
          </p>
        ),
      },
    ],
  },
  {
    id: "8d59a4d8ed684c8d87c25a47674b14d9",
    numeral: "V",
    title: "Planes futuros",
    items: [
      {
        id: "1f21a9cf8dd14daab6f82a967f8210e3",
        q: "¿Hay planes de lanzar una versión para PC o Mac?",
        a: (
          <>
            <p>
              ¡Sí! La versión de escritorio de PenCake ya está disponible.
              Puedes descargarla <a href="/es/download/desktop/">aquí</a>.
            </p>
            <p>
              Ten en cuenta que todavía es una versión preliminar, así que es
              posible que algunas funciones aún no estén del todo
              implementadas. Además, la app de escritorio es solo para usuarios
              Prémium, aunque los usuarios de la versión gratuita pueden
              probarla con funciones limitadas.
            </p>
          </>
        ),
      },
      {
        id: "81a311f6adb44fd3b92fd21784792685",
        q: "No poder buscar dentro de un artículo es incómodo. ¿Van a añadir esa función?",
        a: (
          <p>
            Te entendemos: puede ser frustrante no tener todavía una búsqueda
            dentro del artículo. La estamos estudiando como una de las próximas
            funciones importantes y haremos todo lo posible para que esté
            disponible cuanto antes.
          </p>
        ),
      },
      {
        id: "5227f079dd95401baffaa1269de91894",
        q: "Me gustaría tener opciones de formato como negrita, cursiva, tamaño, color y resaltado.",
        a: (
          <>
            <p>
              Las opciones de formato como negrita, cursiva y resaltado ya están
              disponibles. En el editor, encontrarás una barra de herramientas
              de formato justo encima del teclado. Deslízala hacia un lado una
              vez para ver las opciones de formato.
            </p>
            <p>
              PenCake usa{" "}
              <a href="https://es.wikipedia.org/wiki/Markdown">Markdown</a> para
              dar formato al texto. Por ahora admite negrita, cursiva,
              subrayado, tachado, resaltado, encabezados y líneas horizontales.
              El color del texto todavía no está disponible, pero estamos
              estudiando añadirlo en el futuro.
            </p>
          </>
        ),
      },
      {
        id: "7503ffed1cbe430eb8ec9d390cd9a677",
        q: "Ojalá pudiera cambiar libremente el orden de los artículos.",
        a: (
          <p>
            Tenemos previsto añadir en el futuro una función para reordenar los
            artículos libremente. Mientras tanto, puedes controlar el orden a
            mano cambiando la fecha de tus artículos (en la vista cronológica).
            Otra opción es añadir números como 01, 02, etc., al principio de
            cada título; así, al ordenar por título, quedarán en el orden que
            quieras.
          </p>
        ),
      },
    ],
  },
];

export default function FaqEs() {
  return (
    <>
      <TopNav home="/es/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Ayuda</Kicker>
          <h1>Preguntas frecuentes</h1>
          <p className="pc-hero-sub">
            Todo sobre privacidad, uso diario, Prémium y sincronización, con
            respuestas de quienes hacemos PenCake.
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-faq-contents">
          <nav className="pc-toc" aria-label="Secciones de preguntas frecuentes">
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                <span className="pc-faq-toc-num">{s.numeral}</span>
                <span className="pc-toc-label">{s.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-toc-hint">{s.items.length} preguntas</span>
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
          <h2>¿Tienes más preguntas?</h2>
          <p className="pc-cta-sub">
            Con gusto te ayudamos. Escríbenos cuando quieras. 😊
          </p>
          <div className="pc-actions">
            <a className="pc-btn pc-btn-primary" href="mailto:pencake.app@gmail.com">
              Escríbenos
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/faq/" lang="es" />

      <GoogleAnalytics />
      <FaqDeepLinks />
    </>
  );
}
