import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { qrRedirectScript, storeUrl } from "@/lib/stores";

// Redesigned Traditional Chinese (Taiwan) mobile download page —
// DownloadMobileEn/Ko/Ja's layout. The store labels come from the legacy
// page's link rows, the sub reworks the page's own meta description, and
// the marketing poster is the Taiwan asset. The QR code carries the zh-TW
// URL with ?qr=1, so a scan that somehow falls through still lands here.

const STORES = [
  { key: "ios", label: "在 App Store 下載" },
  { key: "android", label: "在 Google Play 下載" },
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

export default function DownloadMobileZhTw() {
  return (
    <>
      {/* First thing in the document: a scanning phone is redirected while
          the rest of the page is still being parsed, so it never pays for
          the images and chunks it would only have thrown away. */}
      <script dangerouslySetInnerHTML={{ __html: qrRedirectScript() }} />

      <TopNav home="/zh-tw/" />

      <main>
        {/* ——— Title + store links ——— */}
        <header className="pc-page-hero">
          <Kicker>下載</Kicker>
          <h1>PenCake 行動版</h1>
          <p className="pc-hero-sub">
            在極簡的畫面裡，<wbr />專注於你的故事。<wbr />靈感來了，<wbr />就把它寫下來。
          </p>
          <StoreButtons />
          <p className="pc-platforms">支援 iOS / Android · 支援同步</p>
          <aside className="pc-qr-card">
            <img
              src="/assets/images/pencake_qr_download_mobile_zh-tw.svg"
              alt="下載 PenCake 行動版的 QR 碼"
              width="128"
              height="128"
            />
            <div className="pc-qr-text">
              <p className="pc-qr-title">正在用電腦瀏覽嗎？</p>
              <p className="pc-qr-hint">
                用手機相機掃描 QR 碼，就會直接開啟適合你裝置的 App 商店。
              </p>
            </div>
          </aside>
        </header>

        {/* ——— Marketing image ——— */}
        <section
          className="pc-shots-band pc-mdl-shot"
          aria-label="PenCake 行動版畫面"
        >
          <img
            src="/assets/images/pencake_marketing_zhtw.png"
            alt="PenCake：沉浸在你的故事裡吧。三支手機分別顯示日記列表、日記，以及附上照片的旅行日記。"
            width="1440"
            height="932"
            decoding="async"
          />
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>隨時隨地，<wbr />寫下你的故事。</h2>
          <p className="pc-cta-sub">
            在&nbsp;App&nbsp;Store&nbsp;和&nbsp;Google&nbsp;Play 都能免費下載。
          </p>
          <StoreButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/mobile/" lang="zh-tw" />

      <GoogleAnalytics />
    </>
  );
}
