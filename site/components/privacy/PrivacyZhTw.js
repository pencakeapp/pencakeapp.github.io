import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { phrases, plain } from "@/lib/phrases";

// Redesigned Traditional Chinese (Taiwan) privacy policy — PrivacyEn/Ko/Ja's
// layout. The legacy zh-TW copy (content/zh-tw/privacy.json) is reworded
// into natural Taiwan Mandarin clause for clause against the Korean policy —
// same clauses, same bold spans, nothing added or dropped. Mainland terms
// (設備・服務器・賬戶・通過) give way to the Taiwan ones, and the targeted-ads
// line no longer names "third parties", which the Korean policy doesn't.
// Sections keep their legacy Notion block ids so #deep-links keep working.

const SECTIONS = [
  {
    id: "2260d1485a2f408d97152d3af44841d8",
    numeral: "I",
    title: "使用者|建立的內容",
  },
  {
    id: "c42d6a13a86f44d387790383e9f90231",
    numeral: "II",
    title: "Google 使用者|識別碼",
  },
  {
    id: "df2b8b7e15474a74bb039847f3b6bd24",
    numeral: "III",
    title: "匿名化的|產品使用資訊",
  },
];

function PartHead({ section }) {
  return (
    <header className="pc-part-head" id={section.id}>
      <div className="pc-kicker-rule" />
      <h2>
        <span className="pc-part-num">{section.numeral}</span> · {phrases(section.title)}
      </h2>
    </header>
  );
}

export default function PrivacyZhTw() {
  return (
    <>
      <TopNav home="/zh-tw/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>隱私</Kicker>
          <h1>隱私權政策</h1>
          <p className="pc-hero-sub">
            本文件是 Diffathy&nbsp;Inc 所提供的 PenCake&nbsp;之<wbr />隱私權政策。
          </p>
          <p className="pc-prv-updated">最後修訂日期：2020年12月29日</p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-prv-contents">
          <nav className="pc-toc" aria-label="政策目錄">
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                <span className="pc-prv-toc-num">{s.numeral}</span>
                <span className="pc-toc-label">{phrases(s.title)}</span>
                <span className="pc-toc-leader" />
                <span className="pc-toc-hint">→</span>
              </a>
            ))}
          </nav>
        </div>

        {/* ——— I. 使用者建立的內容 ——— */}
        <section className="pc-part" aria-label={plain(SECTIONS[0].title)}>
          <PartHead section={SECTIONS[0]} />
          <div className="pc-prose">
            <p>
              <strong>PenCake 中使用者建立的所有內容，僅儲存在使用者的裝置上。</strong>PenCake 不會將使用者建立的內容傳送至外部伺服器，也不會儲存在外部伺服器上。PenCake 並未另外營運用來儲存使用者所建立內容的伺服器。因此，Diffathy Inc 不會擁有或收集使用者建立的內容。
            </p>
            <h3 id="bcbc85ab1cca47beb3bf0110d5569e42">使用同步功能時</h3>
            <p>
              使用 PenCake 提供的同步功能時，使用者建立的內容不僅會儲存在使用者的裝置上，<strong>也會儲存在使用者本人帳號的第三方雲端儲存空間中。</strong>除此之外，使用者的內容不會儲存在其他任何地方。
            </p>
            <p>
              若使用者擁有多台裝置，且每台裝置皆與同一帳號的雲端儲存空間進行同步連結，則所有裝置上都會儲存相同的使用者內容。
            </p>
            <p>
              可與 PenCake 同步連結的雲端儲存空間包括 iCloud Drive 與 Google Drive。各雲端儲存空間相關的隱私權政策，依各服務提供者與使用者之間的協議所訂之隱私權政策為準。
            </p>
          </div>
        </section>

        {/* ——— II. Google 使用者識別碼 ——— */}
        <section className="pc-part" aria-label={plain(SECTIONS[1].title)}>
          <PartHead section={SECTIONS[1]} />
          <div className="pc-prose">
            <p>
              使用者為設定同步而登入 Google Drive 時，Google 會為了管理 OAuth 驗證而收集使用者識別碼。Google 對此提供的官方說明，可在<a href="https://developers.google.com/identity/sign-in/ios/app-privacy">這份文件</a>中查看。
            </p>
          </div>
        </section>

        {/* ——— III. 匿名化的產品使用資訊 ——— */}
        <section className="pc-part" aria-label={plain(SECTIONS[2].title)}>
          <PartHead section={SECTIONS[2]} />
          <div className="pc-prose">
            <p>
              PenCake 為了透過使用者現況分析與產品功能使用分析來改善產品，使用 Google 提供的 <a href="https://firebase.google.com/docs/analytics">Firebase Analytics</a>。此外，PenCake 使用 <a href="https://firebase.google.com/docs/crashlytics">Firebase Crashlytics</a> 分析 App 異常終止的情況，並使用 <a href="https://firebase.google.com/docs/remote-config">Firebase Remote Config</a> 進行產品的遠端設定。這些服務會收集與使用者身分無關的匿名化產品使用資訊。這些資訊不會用於前述目的以外的任何其他用途。例如，我們不會將收集到的資訊用於目標式廣告，也不會為此類用途提供這些資訊。
            </p>
            <p>每項服務所收集的資訊如下。</p>
            <h3 id="0fa1e810da504cc7969ce46a176e8160">所有服務都會收集的資訊</h3>
            <p>裝置型號、作業系統、App 套件 ID、開發平台</p>
            <h3 id="7bc76343f35244c78b3e302b4a12cdf3">Firebase Analytics</h3>
            <p>App 啟動、App 更新、工作階段持續時間等產品互動事件</p>
            <p>App 執行個體 ID、匿名化的 IP 位址等</p>
            <p>Vendor identifier（iOS）、Advertising ID（Android）</p>
            <h3 id="f47cf41a19b345fdac06124e9a24c9db">Firebase Crashlytics</h3>
            <p>
              與當機錯誤相關的資訊（stack traces、relevant application state、custom keys、logs）
            </p>
            <h3 id="41071462cbd541d78144f6044dff20b3">Firebase Remote Config</h3>
            <p>沒有額外收集的資訊。</p>
            <p>如需更詳細的內容，請參考 Google 提供的下列兩份文件。</p>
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
          <h2>有任何<wbr />疑問嗎？</h2>
          <p className="pc-cta-sub">
            💁🏻 如有任何問題，<wbr />請透過電子郵件<wbr />與我們聯絡。
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              寄信給我們
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/privacy/" lang="zh-tw" />

      <GoogleAnalytics />
    </>
  );
}
