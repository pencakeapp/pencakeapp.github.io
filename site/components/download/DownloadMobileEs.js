import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { qrRedirectScript, storeUrl } from "@/lib/stores";

// Redesigned Spanish mobile download page — DownloadMobileEn's layout with
// the legacy Spanish copy where it exists: the store labels come from the
// legacy page's link rows, the sub reworks the page's own meta description
// into the app's tú register, and the marketing poster is the Spanish asset.
// The QR code carries the Spanish URL with ?qr=1, so a scan that somehow
// falls through still lands here.

const STORES = [
  { key: "ios", label: "Descargar en el App Store" },
  { key: "android", label: "Descargar en Google Play" },
];

function StoreButtons() {
  return (
    <div className="pc-actions">
      {STORES.map((s) => (
        <a
          className="pc-btn pc-btn-ghost"
          key={s.key}
          href={storeUrl(s.key, "button")}
        >
          <span className="pc-mdl-glyph" aria-hidden="true">
            ↗
          </span>
          {s.label}
        </a>
      ))}
    </div>
  );
}

export default function DownloadMobileEs() {
  return (
    <>
      {/* First thing in the document: a scanning phone is redirected while
          the rest of the page is still being parsed, so it never pays for
          the images and chunks it would only have thrown away. */}
      <script dangerouslySetInnerHTML={{ __html: qrRedirectScript() }} />

      <TopNav home="/es/" />

      <main>
        {/* ——— Title + store links ——— */}
        <header className="pc-page-hero">
          <Kicker>Descarga</Kicker>
          <h1>Aplicación móvil de PenCake</h1>
          <p className="pc-hero-sub">
            Concéntrate por completo en tu historia, con un diseño minimalista.
            Inspírate y deja crecer tu creatividad.
          </p>
          <StoreButtons />
          <p className="pc-platforms">
            Disponible en iOS y Android · Con sincronización
          </p>
          <aside className="pc-qr-card">
            <img
              src="/assets/images/pencake_qr_download_mobile_es.svg"
              alt="Código QR para descargar la aplicación móvil de PenCake"
              width="128"
              height="128"
            />
            <div className="pc-qr-text">
              <p className="pc-qr-title">¿Estás en tu PC o Mac?</p>
              <p className="pc-qr-hint">
                Escanea el código con la cámara de tu teléfono y se abrirá
                directamente la tienda adecuada para tu dispositivo.
              </p>
            </div>
          </aside>
        </header>

        {/* ——— Marketing image ——— */}
        <section
          className="pc-shots-band pc-mdl-shot"
          aria-label="Pantallas de la aplicación móvil de PenCake"
        >
          <img
            src="/assets/images/pencake_marketing_es.png"
            alt="PenCake: sumérgete en tu historia. Tres teléfonos muestran la lista de artículos de un diario, un artículo y un artículo de viaje con foto."
            width="1440"
            height="932"
            decoding="async"
          />
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Lleva tu historia contigo.</h2>
          <p className="pc-cta-sub">
            Descárgala gratis en el App Store y en Google Play.
          </p>
          <StoreButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/mobile/" lang="es" />

      <GoogleAnalytics />
    </>
  );
}
