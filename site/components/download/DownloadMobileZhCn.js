import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { qrRedirectScript, storeUrl } from "@/lib/stores";

// Redesigned Simplified Chinese (Mainland China) mobile download page —
// DownloadMobileEn/Ko/Ja/ZhTw's layout. The store labels come from the
// legacy page's link rows, the sub reworks the page's own meta description,
// and the marketing poster is the Mainland asset. The QR code carries the
// zh-CN URL with ?qr=1, so a scan that somehow falls through still lands
// here.

const STORES = [
  { key: "ios", label: "在 App Store 下载" },
  { key: "android", label: "在 Google Play 下载" },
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

export default function DownloadMobileZhCn() {
  return (
    <>
      {/* First thing in the document: a scanning phone is redirected while
          the rest of the page is still being parsed, so it never pays for
          the images and chunks it would only have thrown away. */}
      <script dangerouslySetInnerHTML={{ __html: qrRedirectScript() }} />

      <TopNav home="/zh-cn/" />

      <main>
        {/* ——— Title + store links ——— */}
        <header className="pc-page-hero">
          <Kicker>下载</Kicker>
          <h1>PenCake 移动版</h1>
          <p className="pc-hero-sub">
            在极简的界面中，<wbr />专注于你的故事。<wbr />灵感来了，<wbr />就把它写下来。
          </p>
          <StoreButtons />
          <p className="pc-platforms">支持 iOS / Android · 支持同步</p>
          <aside className="pc-qr-card">
            <img
              src="/assets/images/pencake_qr_download_mobile_zh-cn.svg"
              alt="下载 PenCake 移动版的二维码"
              width="128"
              height="128"
            />
            <div className="pc-qr-text">
              <p className="pc-qr-title">正在用电脑浏览吗？</p>
              <p className="pc-qr-hint">
                用手机相机扫描二维码，就会直接打开适合你设备的应用商店。
              </p>
            </div>
          </aside>
        </header>

        {/* ——— Marketing image ——— */}
        <section
          className="pc-shots-band pc-mdl-shot"
          aria-label="PenCake 移动版界面"
        >
          <img
            src="/assets/images/pencake_marketing_zhcn.png"
            alt="PenCake：沉浸在你的故事中吧。三部手机分别显示日记列表、日记，以及附上照片的旅行日记。"
            width="1440"
            height="932"
            decoding="async"
          />
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>随时随地，<wbr />写下你的故事。</h2>
          <p className="pc-cta-sub">
            在&nbsp;App&nbsp;Store&nbsp;和&nbsp;Google&nbsp;Play 都能免费下载。
          </p>
          <StoreButtons />
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/download/mobile/" lang="zh-cn" />

      <GoogleAnalytics />
    </>
  );
}
