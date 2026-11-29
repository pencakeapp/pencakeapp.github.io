import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { qrRedirectScript, storeUrl } from "@/lib/stores";

// Redesigned Indonesian mobile download page — DownloadMobileEn's layout with
// the legacy Indonesian copy where it exists: the sub and the platform line
// rework the page's own meta description in the app's informal "kamu"
// register, and the page says "aplikasi seluler", as the home page's mobile
// download button does. The store buttons keep the legacy page's link rows:
// "Unduh di App Store" is Apple's Indonesian badge; Google's badge reads
// "Temukan di Google Play", so the Play button says "Unduh di Google Play"
// to keep the same verb on both. No Indonesian marketing poster exists, so
// the English one is shown, as the legacy page did. The QR code carries the
// Indonesian URL with ?qr=1, so a scan that somehow falls through still
// lands here.

const STORES = [
  { key: "ios", label: "Unduh di App Store" },
  { key: "android", label: "Unduh di Google Play" },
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

export default function DownloadMobileId() {
  return (
    <>
      {/* First thing in the document: a scanning phone is redirected while
          the rest of the page is still being parsed, so it never pays for
          the images and chunks it would only have thrown away. */}
      <script dangerouslySetInnerHTML={{ __html: qrRedirectScript() }} />

      <TopNav home="/id/" />

      <main>
        {/* ——— Title + store links ——— */}
        <header className="pc-page-hero">
          <Kicker>Unduh</Kicker>
          <h1>Aplikasi Seluler PenCake</h1>
          <p className="pc-hero-sub">
            Fokus sepenuhnya pada ceritamu dengan desain yang minimalis.
            Temukan inspirasi dan tingkatkan kreativitasmu.
          </p>
          <StoreButtons />
          <p className="pc-platforms">
            Tersedia di iOS dan Android · Mendukung sinkronisasi
          </p>
          <aside className="pc-qr-card">
            <img
              src="/assets/images/pencake_qr_download_mobile_id.svg"
              alt="Kode QR untuk mengunduh aplikasi seluler PenCake"
              width="128"
              height="128"
            />
            <div className="pc-qr-text">
              <p className="pc-qr-title">Sedang di komputer?</p>
              <p className="pc-qr-hint">
                Pindai kode ini dengan kamera ponselmu — toko aplikasi yang
                sesuai dengan perangkatmu akan langsung terbuka.
              </p>
            </div>
          </aside>
        </header>

        {/* ——— Marketing image ——— */}
        <section
          className="pc-shots-band pc-mdl-shot"
          aria-label="Tampilan aplikasi seluler PenCake"
        >
          <img
            src="/assets/images/pencake_marketing.jpg"
            alt="PenCake — larut dalam ceritamu. Tiga ponsel menampilkan daftar tulisan buku harian, tulisan berisi puisi, dan tulisan perjalanan dengan foto."
            width="1200"
            height="777"
            decoding="async"
          />
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Bawa ceritamu ke mana pun.</h2>
          <p className="pc-cta-sub">
            Unduh gratis di App Store dan Google Play.
          </p>
          <StoreButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/mobile/" lang="id" />

      <GoogleAnalytics />
    </>
  );
}
