import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { qrRedirectScript, storeUrl } from "@/lib/stores";

// Redesigned French mobile download page — DownloadMobileEn's layout with
// the legacy French copy where it exists: the sub and the platform line
// rework the page's own meta description in the app's informal "tu"
// register. The App Store button follows Apple's French badge ("Télécharger
// dans l’App Store"); the Google Play one keeps the legacy page's
// "Télécharger sur Google Play" so both buttons start with the same verb
// (Google's own French badge reads "Disponible sur Google Play").
// No French marketing poster exists, so the English one is shown, as the
// legacy page did. The QR code carries the French URL with ?qr=1, so a scan
// that somehow falls through still lands here. French typography: &nbsp;
// before ":" and &#8239; before "?" in JSX text.

const STORES = [
  { key: "ios", label: "Télécharger dans l’App Store" },
  { key: "android", label: "Télécharger sur Google Play" },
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

export default function DownloadMobileFr() {
  return (
    <>
      {/* First thing in the document: a scanning phone is redirected while
          the rest of the page is still being parsed, so it never pays for
          the images and chunks it would only have thrown away. */}
      <script dangerouslySetInnerHTML={{ __html: qrRedirectScript() }} />

      <TopNav home="/fr/" />

      <main>
        {/* ——— Title + store links ——— */}
        <header className="pc-page-hero">
          <Kicker>Téléchargement</Kicker>
          <h1>PenCake pour mobile</h1>
          <p className="pc-hero-sub">
            Concentre-toi pleinement sur ton histoire grâce à un design
            minimaliste. Trouve l’inspiration et stimule ta créativité.
          </p>
          <StoreButtons />
          <p className="pc-platforms">
            Disponible sur iOS et Android · Synchronisation prise en charge
          </p>
          <aside className="pc-qr-card">
            <img
              src="/assets/images/pencake_qr_download_mobile_fr.svg"
              alt="Code QR pour télécharger l’appli mobile PenCake"
              width="128"
              height="128"
            />
            <div className="pc-qr-text">
              <p className="pc-qr-title">Tu es sur ordinateur en ce moment&#8239;?</p>
              <p className="pc-qr-hint">
                Scanne le code avec l’appareil photo de ton téléphone&nbsp;: la
                bonne boutique d’applications s’ouvre directement.
              </p>
            </div>
          </aside>
        </header>

        {/* ——— Marketing image ——— */}
        <section
          className="pc-shots-band pc-mdl-shot"
          aria-label="Écrans de l’appli mobile PenCake"
        >
          <img
            src="/assets/images/pencake_marketing.jpg"
            alt="PenCake — plonge dans ton histoire. Sur trois téléphones, la liste d’un journal, une page de journal et une page avec une photo."
            width="1200"
            height="777"
            decoding="async"
          />
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Emporte ton histoire partout avec toi.</h2>
          <p className="pc-cta-sub">
            Téléchargement gratuit sur l’App Store et Google Play.
          </p>
          <StoreButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/mobile/" lang="fr" />

      <GoogleAnalytics />
    </>
  );
}
