import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { qrRedirectScript, storeUrl } from "@/lib/stores";

// Redesigned Portuguese mobile download page — DownloadMobileEn's layout with
// the legacy Portuguese copy where it exists: the store labels come from the
// legacy page's link rows, the sub reworks the page's own meta description
// into natural Brazilian Portuguese, and the marketing poster is the
// Brazilian asset (pencake_marketing_ptbr). The QR code carries the
// Portuguese URL with ?qr=1, so a scan that somehow falls through still
// lands here.

const STORES = [
  { key: "ios", label: "Baixar na App Store" },
  { key: "android", label: "Baixar no Google Play" },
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

export default function DownloadMobilePt() {
  return (
    <>
      {/* First thing in the document: a scanning phone is redirected while
          the rest of the page is still being parsed, so it never pays for
          the images and chunks it would only have thrown away. */}
      <script dangerouslySetInnerHTML={{ __html: qrRedirectScript() }} />

      <TopNav home="/pt/" />

      <main>
        {/* ——— Title + store links ——— */}
        <header className="pc-page-hero">
          <Kicker>Download</Kicker>
          <h1>PenCake para celular</h1>
          <p className="pc-hero-sub">
            Concentre-se totalmente na sua história, com um design minimalista.
            Inspire-se e aumente sua criatividade.
          </p>
          <StoreButtons />
          <p className="pc-platforms">
            Disponível para iOS e Android · Com sincronização
          </p>
          <aside className="pc-qr-card">
            <img
              src="/assets/images/pencake_qr_download_mobile_pt.svg"
              alt="Código QR para baixar o PenCake no celular"
              width="128"
              height="128"
            />
            <div className="pc-qr-text">
              <p className="pc-qr-title">Está no computador?</p>
              <p className="pc-qr-hint">
                Escaneie o código com a câmera do celular: a loja certa para o
                seu aparelho abre na hora.
              </p>
            </div>
          </aside>
        </header>

        {/* ——— Marketing image ——— */}
        <section
          className="pc-shots-band pc-mdl-shot"
          aria-label="Telas do PenCake para celular"
        >
          <img
            src="/assets/images/pencake_marketing_ptbr.png"
            alt="PenCake: mergulhe na sua história. Três celulares mostram a lista de artigos de um diário, um artigo e um artigo de viagem com foto."
            width="1440"
            height="932"
            decoding="async"
          />
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Leve sua história com você.</h2>
          <p className="pc-cta-sub">
            Baixe grátis na App Store e no Google Play.
          </p>
          <StoreButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/mobile/" lang="pt" />

      <GoogleAnalytics />
    </>
  );
}
