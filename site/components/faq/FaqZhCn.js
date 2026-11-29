import GoogleAnalytics from "@/components/GoogleAnalytics";
import FaqDeepLinks from "@/components/faq/FaqDeepLinks";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Simplified Chinese (Mainland China) FAQ — FaqEn/Ko/Ja/ZhTw's
// layout. The answers follow the Korean FAQ question for question,
// rewritten from the legacy zh-CN page (content/zh-cn/faq.json, machine-
// translated) into natural Mainland Chinese with the app's own zh-Hans UI
// labels (故事・文章・主菜单・回收站・版本历史记录…). Sections and questions
// keep the legacy zh-CN Notion block ids so existing #deep-links continue to
// work.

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
    id: "ee9d53b2f6b8435ba86a3a75426c3679",
    numeral: "I",
    title: "一般问题",
    items: [
      {
        id: "1230cf88456b458cb0dbd2f1625f366a",
        q: "我写的文章会被别人看到吗？",
        a: (
          <p>
            不会，别人看不到。PenCake 不会把你写的文章上传到服务器，只会保存在你的设备上。因此，不想让别人看到的内容，也可以放心地写。这是 PenCake 最大的特点之一。即使使用同步功能，文件也只会保存在你本人账号的 Google Drive 或 iCloud 中，其他人无法看到。
          </p>
        ),
      },
      {
        id: "a999cbde3f1b4a36944a33cdfb8d010e",
        q: "我想在多台设备上，用同一个账号使用 App。",
        a: (
          <p>
            使用 App 的同步功能，就能把多台设备连接到同一个云端账号一起使用。目前支持的云存储服务是 Google Drive 和 iCloud。使用 Google Drive 的话，Android 设备和 Apple 设备之间也能同步。
          </p>
        ),
      },
      {
        id: "47ca4b0068564094b1e78663081b96d9",
        q: "换手机或删除 App 后，我写的文章会全部消失吗？",
        a: (
          <>
            <p>
              会的。如果没有同步就换手机或删除 App，你写的文章会全部消失，因为文章不会上传到服务器，只保存在设备上。所以我们强烈建议使用同步功能。
            </p>
            <p>
              同步之后，你写的文章会备份到 Google Drive 等云存储中。即使换了手机或重新安装 App，只要用同一个云端账号再次同步，就能把文章全部恢复。
            </p>
            <Note>
              免费版只能手动同步，请记得经常点击<code>立即同步</code>按钮进行同步。
            </Note>
          </>
        ),
      },
      {
        id: "5e6d6e3e522e4b0390e1db735987ea61",
        q: "我忘记密码了。",
        a: (
          <>
            <p>别担心。给我们发邮件，我们会帮助你。</p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "c8fa605d60ef41239b344c9da03c5635",
    numeral: "II",
    title: "使用方法",
    items: [
      {
        id: "6b6f922c5db243bf95c6f37a553c983a",
        q: "删除的文章可以恢复吗？",
        a: (
          <p>
            删除的文章会暂时存放在回收站中，30 天内都可以恢复，超过 30 天就会永久删除。要查看回收站，请长按<code>主菜单</code>按钮打开<code>故事列表</code>页面，再点击页面右上角的<code>菜单</code>按钮。
          </p>
        ),
      },
      {
        id: "e7e7c2d5a5c042b7a6094d2b79fbbad9",
        q: "我找不到回收站。",
        a: (
          <p>
            长按<code>主菜单</code>按钮，就会打开<code>故事列表</code>页面。在这里点击右上角的<code>菜单</code>按钮，就能看到回收站。删除的文章会在回收站中暂时存放 30 天。
          </p>
        ),
      },
      {
        id: "da4eca7ea16744af86d3d354c85bcec9",
        q: "我不小心改了文章，可以回到之前的版本吗？",
        a: (
          <p>
            可以。在<code>文章页面</code>点击右下角的<code>菜单</code>按钮，就会看到<code>版本历史记录</code>。在这里可以查看这篇文章的更改历史记录，必要时也能回到之前的版本。更改历史记录在免费版中保存 3 天，在高级版中保存 90 天。
          </p>
        ),
      },
      {
        id: "727f70f3dc4b41f4b00648ee173784df",
        q: "我想改变文章的排列顺序。",
        a: (
          <p>
            长按故事标题，就能更改排序方式。目前提供四种：标题（A 至 Z）、标题（Z 至 A）、最新、最旧。我们也正在努力加入按修改时间和按编号排序的方式。目前还没有自由调整文章顺序的功能，但我们一定会在未来加入。
          </p>
        ),
      },
      {
        id: "a5c388b5429340faaff2222c46ebbbc7",
        q: "我想调整故事的顺序。",
        a: (
          <p>
            长按<code>主菜单</code>按钮，就会打开<code>故事列表</code>。在这里长按故事标题，拖动到想要的位置后松开，就能调整故事的顺序。
          </p>
        ),
      },
      {
        id: "5dd949d7f5d34fe0ae36ed4c20fb420e",
        q: "我想直接进入某个故事。",
        a: (
          <p>
            长按<code>主菜单</code>按钮，就会打开<code>故事列表</code>。在这里点击故事标题，就能直接进入该故事。长按故事标题还可以调整顺序，不妨一起试试。
          </p>
        ),
      },
      {
        id: "daa4c6c89e114252a7054d14d0432ca5",
        q: "我想给故事分类。有类似文件夹的功能吗？",
        a: (
          <p>
            有的，PenCake 提供文件夹功能。长按<code>主菜单</code>按钮，就会打开<code>故事列表</code>。在这里点击左上角的<code>+</code>按钮，就能添加文件夹。创建文件夹后，把故事移到该文件夹的下方，故事就会放进这个文件夹。点击文件夹，可以将它折叠或展开。要移动故事，请长按故事标题，拖动到想要的位置后松开。
          </p>
        ),
      },
      {
        id: "9a7fb843575d4f09b0125fe98b99f744",
        q: "如何编辑或删除文件夹？",
        a: <p>将文件夹向左或向右滑动，就能编辑或删除。</p>,
      },
      {
        id: "dce36b0fe3c84a1c9dcfa1bb3d800f10",
        q: "如何删除故事？",
        a: (
          <p>
            依次点击<code>主菜单</code> &gt; <code>这个故事</code> &gt; <code>删除故事</code>即可。故事里的所有文章都会暂时存放在回收站中，30 天后永久删除。
          </p>
        ),
      },
    ],
  },
  {
    id: "b0409a3a8daf4ac4b53be22c46568ae4",
    numeral: "III",
    title: "购买高级版",
    items: [
      {
        id: "8fc18c68794d4e72afd94dc012ecbaa5",
        q: "尝试恢复购买时，显示没有购买记录。",
        a: (
          <>
            <p>
              在 Android 上，如果设备的账号设置中登录了多个账号，有时会无法正确读取购买记录。这种情况下，请只保留购买时使用的账号，暂时移除其他账号后，再试一次恢复购买。给你带来不便，非常抱歉。😭
            </p>
            <p>
              如果是从 Android 换到 iPhone，或从 iPhone 换到 Android，由于应用商店不同，原则上无法恢复购买。不过，只要使用 App 的同步功能，即使换了手机，也不用另外购买就能继续使用高级版。
            </p>
          </>
        ),
      },
      {
        id: "75569e9e0b774bfebe225db3ff9261e3",
        q: "我已经购买了高级版，每台设备都要另外购买吗？",
        a: (
          <>
            <p>
              不需要。使用 App 的同步功能，不只是你写的文章，高级版的状态也会一起同步。因此，只要用同步功能把现在的设备和新设备连接起来，不用另外购买，所有设备都能使用高级版。
            </p>
            <p>
              即使不使用同步功能，只要是 Android 设备之间，或 Apple 设备之间，也能通过恢复购买功能使用高级版，无需另外购买。前往<code>菜单</code> &gt; <code>设置</code> &gt; <code>高级版</code>页面，点击右上角的<code>恢复购买</code>按钮，就能恢复购买。
            </p>
          </>
        ),
      },
      {
        id: "59522d67c9234223bf43d2675201f6bd",
        q: "我在 Android 上购买了高级版，在 iPhone 上也要另外购买吗？",
        a: (
          <>
            <p>
              不需要。使用 App 的同步功能，不只是你写的文章，高级版的状态也会一起同步。因此，只要用同步功能把现在的设备和新设备连接起来，不用另外购买，所有设备都能使用高级版。不过，如果在没有同步的情况下就换掉了旧设备，由于应用商店不同，原则上无法恢复购买。这种情况下，请发邮件联系我们。
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
      {
        id: "b01041d479454265b8197a103b8aa4fc",
        q: "我在 iPhone 上购买了高级版，在 Android 上也要另外购买吗？",
        a: (
          <>
            <p>
              不需要。使用 App 的同步功能，不只是你写的文章，高级版的状态也会一起同步。因此，只要用同步功能把现在的设备和新设备连接起来，不用另外购买，所有设备都能使用高级版。不过，如果在没有同步的情况下就换掉了旧设备，由于应用商店不同，原则上无法恢复购买。这种情况下，请发邮件联系我们。
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "db934ecee15d40e99cd6f700e1d54f85",
    numeral: "IV",
    title: "同步",
    items: [
      {
        id: "5cbdedfc20e44e2eb22a902308d88e56",
        q: "iCloud 好像无法同步。",
        a: (
          <>
            <p>
              iCloud 的文件上传和下载完全由 iOS 控制。问题在于，iOS 有时会推迟甚至暂停 iCloud 的上传和下载，而 App 没有办法干预，因此同步也可能跟着延迟或停住。给你带来不便，非常抱歉。遇到这种情况时，请在设备的 iCloud 设置中关闭 iCloud 云盘，几秒后再重新打开。接着打开 Apple 的<span className="pc-zh-punct-sans">“</span>文件<span className="pc-zh-punct-sans">”</span>App，确认 iCloud 云盘里的普通文件能否正常显示。如果都没问题，请过几分钟后再到 PenCake App 中重新同步。
            </p>
            <p>
              如果希望同步更稳定，我们建议使用 Google Drive。Google Drive 的文件上传和下载可以完全由 App 控制，因此不会出现这种情况。另外，使用 Google Drive 也能在 iOS 和 Android 之间，或 iOS 和 Windows 电脑之间同步。
            </p>
          </>
        ),
      },
      {
        id: "49d86a2a81324ced8c57e78e5d233639",
        q: "已经同步到 Google Drive，但在 Google Drive 里找不到文件。",
        a: (
          <>
            <p>
              同步到 Google Drive 的数据，会保存在你账号 Google Drive 中的<code>应用数据文件夹</code>。这是专门存放 App 数据的隐藏文件夹，所以看不到里面的内容，只能查看占用的容量。
            </p>
            <p>
              之所以保存在应用数据文件夹，而不是<code>用户文件夹</code>，是为了尽可能安全地保管数据。如果保存在用户文件夹，可能会不小心删除或修改文件。
            </p>
            <p>
              使用 <a href="/zh-cn/download/desktop/">PenCake PC 版</a>，就能直接在电脑上写作和编辑文章。
            </p>
          </>
        ),
      },
      {
        id: "63253f1157934ce39f9f68fe70d009f9",
        q: "我想查看同步到 Google Drive 的数据大小。",
        a: (
          <>
            <ol>
              <li>
                在电脑上打开 Google Drive 网站。<a href="https://drive.google.com/">https://drive.google.com/</a>
              </li>
              <li>
                点击右上角的 ⚙️<code>设置按钮</code>。
              </li>
              <li>
                前往<code>设置</code> &gt; <code>管理应用</code>。
              </li>
              <li>页面上会列出使用应用数据文件夹的 App。</li>
              <li>在 PenCake 名称的正下方，会显示同步数据的容量。</li>
            </ol>
            <Note>
              <strong>注意：</strong>如果在这里点击<code>删除隐藏的应用数据</code>，同步的数据将会被完全删除！
            </Note>
          </>
        ),
      },
      {
        id: "87e7c057736e41e89f21459561162a46",
        q: "出现 [403] storageQuotaExceeded 错误。",
        a: (
          <p>
            这个错误表示你账号的 Google Drive 空间已满，因此无法同步。你可以在 <a href="https://myaccount.google.com/">Google 账号页面</a>查看当前使用的容量。请注意，账号的使用容量是将所有 Google 服务合并计算的。
          </p>
        ),
      },
      {
        id: "cc4ed2bca5e04be79b7dacda2d141f53",
        q: "iPhone 和 Android 之间可以同步吗？",
        a: (
          <p>
            可以。使用 Google Drive 同步，无论是哪种设备都能同步。iCloud 只能在 Apple 设备上使用，因此无法与 Android 同步，敬请谅解。
          </p>
        ),
      },
    ],
  },
  {
    id: "ba616ec07da045d8ba261665544c0c26",
    numeral: "V",
    title: "开发计划",
    items: [
      {
        id: "164bd67df57c45d491dcca2703c4d180",
        q: "有推出 Windows 版或 Mac 版的计划吗？",
        a: (
          <>
            <p>
              有的，PenCake PC 版已经推出了！你可以在<a href="/zh-cn/download/desktop/">这里</a>下载。
            </p>
            <p>
              目前仍是预览版，部分功能可能尚未完全实现，敬请谅解。此外，PC 版仅面向高级版用户，免费用户可以在功能受限的情况下试用。
            </p>
          </>
        ),
      },
      {
        id: "c80378c556c0406ea77bd8ee2c3f29ec",
        q: "没有搜索功能，很不方便。",
        a: (
          <p>
            作为一款笔记 App，却还没有搜索功能，真的非常抱歉。我们正在积极考虑将搜索功能作为下一个加入的主要功能，会尽快让大家用上。
          </p>
        ),
      },
      {
        id: "a95d1a7b8e1e4e718fbda30fadab5d0c",
        q: "希望能有粗体、斜体、字号、文字颜色、突出显示等格式功能。",
        a: (
          <>
            <p>
              粗体、斜体、突出显示等格式功能现在已经可以使用了。在编辑页面中，键盘正上方有格式工具栏，将工具栏横向滑动一次，就会出现格式选项。
            </p>
            <p>
              PenCake 使用 <a href="https://zh.wikipedia.org/zh-cn/Markdown">Markdown</a> 设置文本格式。目前支持的格式有粗体、斜体、下划线、删除线、突出显示、标题和分割线。文字颜色目前还不支持，但我们正在积极考虑在未来加入。
            </p>
          </>
        ),
      },
      {
        id: "b569c3fef32849ad9c2f6a77da0d0005",
        q: "希望能自由调整文章的顺序。",
        a: (
          <p>
            自由调整文章顺序的功能，我们一定会在未来加入。给你带来不便，非常抱歉。目前可以先按最新或最旧排序，再修改每篇文章的日期来调整顺序。也推荐你按标题排序，并在标题前面加上 01、02 这样的编号。
          </p>
        ),
      },
    ],
  },
];

export default function FaqZhCn() {
  return (
    <>
      <TopNav home="/zh-cn/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>帮助</Kicker>
          <h1>常见问题</h1>
          <p className="pc-hero-sub">
            从文章的<wbr />隐私、<wbr />使用方法，<wbr />到高级版<wbr />与同步。
            <wbr />由&nbsp;PenCake&nbsp;开发团队<wbr />亲自为你解答。
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-faq-contents">
          <nav className="pc-toc" aria-label="常见问题目录">
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                <span className="pc-faq-toc-num">{s.numeral}</span>
                <span className="pc-toc-label">{s.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-toc-hint">{s.items.length} 个问题</span>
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
          <h2>问题<wbr />解决了吗？</h2>
          <p className="pc-cta-sub">
            如果还有其他想问的，<wbr />欢迎随时联系我们 😀
          </p>
          <div className="pc-actions">
            <a className="pc-btn pc-btn-primary" href="mailto:pencake.app@gmail.com">
              给我们发邮件
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/faq/" lang="zh-cn" />

      <GoogleAnalytics />
      <FaqDeepLinks />
    </>
  );
}
