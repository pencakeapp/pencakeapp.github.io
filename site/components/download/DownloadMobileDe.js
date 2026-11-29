import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { qrRedirectScript, storeUrl } from "@/lib/stores";

// Redesigned German mobile download page — DownloadMobileEn's layout with
// the legacy German copy where it exists: the sub and the platform line
// rework the page's own meta description in the app's informal "du"
// register, and the marketing poster is the German asset. The store buttons
// are worded after the stores' German badges ("Laden im App Store", "Jetzt
// bei Google Play") so that both end in the same verb: "Im App Store laden",
// "Bei Google Play laden". The QR code carries the German URL with ?qr=1, so
// a scan that somehow falls through still lands here.

const STORES = [
  { key: "ios", label: "Im App Store laden" },
  { key: "android", label: "Bei Google Play laden" },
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

export default function DownloadMobileDe() {
  return (
    <>
      {/* First thing in the document: a scanning phone is redirected while
          the rest of the page is still being parsed, so it never pays for
          the images and chunks it would only have thrown away. */}
      <script dangerouslySetInnerHTML={{ __html: qrRedirectScript() }} />

      <TopNav home="/de/" />

      <main>
        {/* ——— Title + store links ——— */}
        <header className="pc-page-hero">
          <Kicker>Download</Kicker>
          <h1>PenCake Mobile-App</h1>
          <p className="pc-hero-sub">
            Dank der minimalistischen Oberfläche konzentrierst du dich ganz auf
            deine Geschichte. Lass dich inspirieren und steigere deine
            Kreativität.
          </p>
          <StoreButtons />
          <p className="pc-platforms">
            Verfügbar für iOS und Android · Synchronisierung möglich
          </p>
          <aside className="pc-qr-card">
            <img
              src="/assets/images/pencake_qr_download_mobile_de.svg"
              alt="QR-Code zum Herunterladen der PenCake Mobile-App"
              width="128"
              height="128"
            />
            <div className="pc-qr-text">
              <p className="pc-qr-title">Gerade am Computer?</p>
              <p className="pc-qr-hint">
                Scanne den Code mit der Kamera deines Smartphones – es öffnet
                sich direkt der passende Store für dein Gerät.
              </p>
            </div>
          </aside>
        </header>

        {/* ——— Marketing image ——— */}
        <section
          className="pc-shots-band pc-mdl-shot"
          aria-label="Ansichten der PenCake Mobile-App"
        >
          <img
            src="/assets/images/pencake_marketing_de.jpg"
            alt="PenCake – Verliere dich in deiner Geschichte. Drei Smartphones zeigen eine Tagebuchliste, einen Eintrag mit einem Gedicht und einen Reiseeintrag mit Foto."
            width="1200"
            height="777"
            decoding="async"
          />
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Nimm deine Geschichte überallhin mit.</h2>
          <p className="pc-cta-sub">
            Kostenloser Download im App Store und bei Google Play.
          </p>
          <StoreButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/mobile/" lang="de" />

      <GoogleAnalytics />
    </>
  );
}
