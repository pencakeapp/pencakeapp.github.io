import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { phrases, plain } from "@/lib/phrases";

// Redesigned Simplified Chinese (Mainland China) privacy policy —
// PrivacyEn/Ko/Ja/ZhTw's layout. The legacy zh-CN copy
// (content/zh-cn/privacy.json) is reworded into natural Mainland Chinese
// clause for clause against the Korean policy — same clauses, same bold
// spans, nothing added or dropped — and, like the Korean policy, the
// targeted-ads line names no "third parties".
// Sections keep their legacy Notion block ids so #deep-links keep working.

const SECTIONS = [
  {
    id: "ba21b810ae7247e8b8a4e83c500a25d9",
    numeral: "I",
    title: "用户|创建的内容",
  },
  {
    id: "fc597ec443e845879f7e063af9df7e22",
    numeral: "II",
    title: "Google 用户|标识符",
  },
  {
    id: "58df43b1991e44aba565c350afed6ed5",
    numeral: "III",
    title: "匿名化的|产品使用信息",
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

export default function PrivacyZhCn() {
  return (
    <>
      <TopNav home="/zh-cn/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>隐私</Kicker>
          <h1>隐私政策</h1>
          <p className="pc-hero-sub">
            本文档是 Diffathy&nbsp;Inc 提供的 PenCake 隐私政策。
          </p>
          <p className="pc-prv-updated">最后修订日期：2020年12月29日</p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-prv-contents">
          <nav className="pc-toc" aria-label="政策目录">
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

        {/* ——— I. 用户创建的内容 ——— */}
        <section className="pc-part" aria-label={plain(SECTIONS[0].title)}>
          <PartHead section={SECTIONS[0]} />
          <div className="pc-prose">
            <p>
              <strong>PenCake 中用户创建的所有内容，仅保存在用户的设备上。</strong>PenCake 不会将用户创建的内容传输到外部服务器，也不会保存在外部服务器上。PenCake 没有另外运营用于保存用户所创建内容的服务器。因此，Diffathy Inc 不会拥有或收集用户创建的内容。
            </p>
            <h3 id="7dcb9a5cab8c4b6da8f6b74c59da89e9">使用同步功能时</h3>
            <p>
              使用 PenCake 提供的同步功能时，用户创建的内容不仅会保存在用户的设备上，<strong>也会保存在用户本人账号的第三方云存储中。</strong>除此之外，用户的内容不会保存在其他任何地方。
            </p>
            <p>
              如果用户拥有多台设备，且每台设备都与同一账号的云存储进行同步连接，则所有设备上都会保存相同的用户内容。
            </p>
            <p>
              可与 PenCake 同步连接的云存储包括 iCloud Drive 和 Google Drive。与各云存储相关的隐私政策，以各服务提供商与用户之间的协议所约定的隐私政策为准。
            </p>
          </div>
        </section>

        {/* ——— II. Google 用户标识符 ——— */}
        <section className="pc-part" aria-label={plain(SECTIONS[1].title)}>
          <PartHead section={SECTIONS[1]} />
          <div className="pc-prose">
            <p>
              用户为设置同步而登录 Google Drive 时，Google 会为了管理 OAuth 认证而收集用户标识符。Google 就此提供的官方说明，可在<a href="https://developers.google.com/identity/sign-in/ios/app-privacy">这份文档</a>中查看。
            </p>
          </div>
        </section>

        {/* ——— III. 匿名化的产品使用信息 ——— */}
        <section className="pc-part" aria-label={plain(SECTIONS[2].title)}>
          <PartHead section={SECTIONS[2]} />
          <div className="pc-prose">
            <p>
              为了通过分析用户概况和产品功能的使用情况来改进产品，PenCake 使用 Google 提供的 <a href="https://firebase.google.com/docs/analytics">Firebase Analytics</a>。此外，PenCake 使用 <a href="https://firebase.google.com/docs/crashlytics">Firebase Crashlytics</a> 分析 App 异常退出的情况，并使用 <a href="https://firebase.google.com/docs/remote-config">Firebase Remote Config</a> 进行产品的远程配置。这些服务会收集与用户身份无关的匿名化产品使用信息。这些信息不会用于前述目的以外的任何其他用途。例如，我们不会将收集到的信息用于定向广告，也不会为此类用途提供这些信息。
            </p>
            <p>各项服务收集的信息如下。</p>
            <h3 id="bf451662c7e441db941fd4a524aa0346">所有服务都会收集的信息</h3>
            <p>设备型号、操作系统、App 捆绑包 ID、开发平台</p>
            <h3 id="c01f1b8dd0f941e8850e889f17269d88">Firebase Analytics</h3>
            <p>App 启动、App 更新、会话时长等产品交互事件</p>
            <p>App 实例 ID、匿名化的 IP 地址等</p>
            <p>Vendor identifier（iOS）、Advertising ID（Android）</p>
            <h3 id="0a2f9a901e2e4c6c8b5f42cf76888d96">Firebase Crashlytics</h3>
            <p>
              与崩溃错误相关的信息（stack traces、relevant application state、custom keys、logs）
            </p>
            <h3 id="2a00ae713db842eb8896ff872a832d3b">Firebase Remote Config</h3>
            <p>没有额外收集的信息。</p>
            <p>如需了解更多详情，请参阅 Google 提供的以下两份文档。</p>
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
          <h2>有任何<wbr />疑问吗？</h2>
          <p className="pc-cta-sub">
            💁🏻 如有任何问题，<wbr />请通过电子邮件<wbr />联系我们。
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              给我们发邮件
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/privacy/" lang="zh-cn" />

      <GoogleAnalytics />
    </>
  );
}
