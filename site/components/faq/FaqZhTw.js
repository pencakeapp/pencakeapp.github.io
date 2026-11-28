import GoogleAnalytics from "@/components/GoogleAnalytics";
import FaqDeepLinks from "@/components/faq/FaqDeepLinks";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Traditional Chinese (Taiwan) FAQ — FaqEn/Ko/Ja's layout. The
// answers follow the Korean FAQ question for question, rewritten from the
// legacy zh-TW page (content/zh-tw/faq.json, machine-translated and full of
// Mainland terms such as 菜單/服務器) into natural Taiwan Mandarin with the
// app's own zh-Hant UI labels (故事・文章・主選單・版本記錄…). Sections and
// questions keep the legacy zh-TW Notion block ids so existing #deep-links
// continue to work.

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
    id: "f376ce34e9264a01b03888f99af2bea1",
    numeral: "I",
    title: "一般",
    items: [
      {
        id: "bd32b38d55064823aeea941bef3a4f04",
        q: "我寫的文章會被別人看到嗎？",
        a: (
          <p>
            不會，別人看不到。PenCake 不會把你寫的文章上傳到伺服器，只會儲存在你的裝置上。因此，不想讓別人看到的內容，也可以安心地寫。這是 PenCake 最大的特色之一。即使使用同步功能，檔案也只會儲存在你本人帳號的 Google Drive 或 iCloud 中，其他人無法看到。
          </p>
        ),
      },
      {
        id: "99e5af3f7ed8453898dd7367a6583fca",
        q: "我想在多台裝置上，用同一個帳號使用 App。",
        a: (
          <p>
            使用 App 的同步功能，就能把多台裝置連到同一個雲端帳號一起使用。目前支援的雲端儲存服務是 Google Drive 和 iCloud。使用 Google Drive 的話，Android 裝置和 Apple 裝置之間也能同步。
          </p>
        ),
      },
      {
        id: "ed0e01d3c7444a4b9c170bde09cc8d4d",
        q: "換手機或刪除 App 後，我寫的文章會全部消失嗎？",
        a: (
          <>
            <p>
              會的。如果沒有同步就換手機或刪除 App，你寫的文章會全部消失，因為文章不會上傳到伺服器，只儲存在裝置上。所以我們強烈建議使用同步功能。
            </p>
            <p>
              同步之後，你寫的文章會備份到 Google Drive 等雲端儲存空間。即使換了手機或重新安裝 App，只要用同一個雲端帳號再次同步，就能把文章全部還原。
            </p>
            <Note>
              免費版只能手動同步，請記得經常按下<code>立即同步</code>按鈕進行同步。
            </Note>
          </>
        ),
      },
      {
        id: "ebb482a86df94169bbf5d930c5848dfc",
        q: "我忘記密碼了。",
        a: (
          <>
            <p>別擔心。寄電子郵件給我們，我們會協助你。</p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "4c3160cba11945059e8aff0200700955",
    numeral: "II",
    title: "使用方式",
    items: [
      {
        id: "040e21f9c5eb4714aac737d2664f2616",
        q: "刪除的文章可以還原嗎？",
        a: (
          <p>
            刪除的文章會暫時存放在垃圾桶中，30 天內都可以還原，超過 30 天就會永久刪除。要查看垃圾桶，請長按<code>主選單</code>按鈕打開<code>故事列表</code>畫面，再按畫面右上角的<code>選單</code>按鈕。
          </p>
        ),
      },
      {
        id: "b8891ea38e7644d58e0a89a7eb5e10ee",
        q: "我找不到垃圾桶。",
        a: (
          <p>
            長按<code>主選單</code>按鈕，就會打開<code>故事列表</code>畫面。在這裡按右上角的<code>選單</code>按鈕，就能看到垃圾桶。刪除的文章會在垃圾桶中暫時存放 30 天。
          </p>
        ),
      },
      {
        id: "2099f87abc3c413580f46aac223e4630",
        q: "我不小心改到文章了，可以回到之前的版本嗎？",
        a: (
          <p>
            可以。在<code>文章畫面</code>按右下角的<code>選單</code>按鈕，就會看到<code>版本記錄</code>。在這裡可以查看這篇文章的變更記錄，必要時也能回到之前的版本。變更記錄在免費版會保留 3 天，在高級版會保留 90 天。
          </p>
        ),
      },
      {
        id: "6272ea90905f43a8ab4a04ec8d120f2f",
        q: "我想改變文章的排列順序。",
        a: (
          <p>
            長按故事標題，就能變更排序方式。目前提供四種：標題（A 至 Z）、標題（Z 至 A）、最新、最舊。我們也正在努力加入依修改時間與依編號排序的方式。目前還沒有自由調整文章順序的功能，但我們一定會在未來加入。
          </p>
        ),
      },
      {
        id: "292b25ce1c214bddbff277d649a295a2",
        q: "我想調整故事的順序。",
        a: (
          <p>
            長按<code>主選單</code>按鈕，就會打開<code>故事列表</code>。在這裡長按故事標題，拖曳到想要的位置後放開，就能調整故事的順序。
          </p>
        ),
      },
      {
        id: "0dfa3696a45b4936910fc548f4347de8",
        q: "我想直接前往某個故事。",
        a: (
          <p>
            長按<code>主選單</code>按鈕，就會打開<code>故事列表</code>。在這裡點一下故事標題，就能直接前往該故事。長按故事標題還可以調整順序，不妨一起試試看。
          </p>
        ),
      },
      {
        id: "0eb8470d491f4b1d91987e4a65bf3627",
        q: "我想把故事分類。有類似資料夾的功能嗎？",
        a: (
          <p>
            有的，PenCake 提供資料夾功能。長按<code>主選單</code>按鈕，就會打開<code>故事列表</code>。在這裡按左上角的<code>+</code>按鈕，就能新增資料夾。建立資料夾後，把故事移到該資料夾的下方，故事就會放進這個資料夾。點一下資料夾，可以將它摺疊或展開。要移動故事，請長按故事標題，拖曳到想要的位置後放開。
          </p>
        ),
      },
      {
        id: "361e591a11044eef94757e5a965fe77a",
        q: "如何編輯或刪除資料夾？",
        a: <p>將資料夾向左或向右滑動，就能編輯或刪除。</p>,
      },
      {
        id: "c0a87d78fde541c6a21411d84db5144e",
        q: "如何刪除故事？",
        a: (
          <p>
            可以從<code>主選單</code> &gt; <code>這個故事</code> &gt; <code>刪除故事</code>刪除。故事裡的所有文章都會暫時存放在垃圾桶中，30 天後永久刪除。
          </p>
        ),
      },
    ],
  },
  {
    id: "c5bc482fb8174d4aa716ffb3b3e799ef",
    numeral: "III",
    title: "購買高級版",
    items: [
      {
        id: "edecea0b986247a5b4ce50069bb7856b",
        q: "嘗試還原購買時，顯示沒有購買記錄。",
        a: (
          <>
            <p>
              在 Android 上，如果裝置的帳號設定中登入了多個帳號，有時會無法正確讀取購買記錄。這種情況下，請只保留購買時使用的帳號，暫時移除其他帳號後，再試一次還原購買。造成不便，非常抱歉。😭
            </p>
            <p>
              如果是從 Android 換到 iPhone，或從 iPhone 換到 Android，由於 App 商店不同，原則上無法還原購買。不過，只要使用 App 的同步功能，即使換了手機，也不必另外購買就能繼續使用高級版。
            </p>
          </>
        ),
      },
      {
        id: "edc94939a9f945a784e2afa36c05c998",
        q: "我已經購買高級版，每台裝置都要另外購買嗎？",
        a: (
          <>
            <p>
              不需要。使用 App 的同步功能，不只是你寫的文章，高級版的狀態也會一起同步。因此，只要用同步功能把現在的裝置和新裝置連起來，不必另外購買，所有裝置都能使用高級版。
            </p>
            <p>
              即使不使用同步功能，只要是 Android 裝置之間，或 Apple 裝置之間，也能透過還原購買功能，不必另外購買就使用高級版。前往<code>選單</code> &gt; <code>設定</code> &gt; <code>高級版</code>頁面，按右上角的<code>還原購買</code>按鈕，就能還原購買。
            </p>
          </>
        ),
      },
      {
        id: "c0964dc00e8a4279b2d2311a3884429e",
        q: "我在 Android 上購買了高級版，在 iPhone 上也要另外購買嗎？",
        a: (
          <>
            <p>
              不需要。使用 App 的同步功能，不只是你寫的文章，高級版的狀態也會一起同步。因此，只要用同步功能把現在的裝置和新裝置連起來，不必另外購買，所有裝置都能使用高級版。不過，如果在沒有同步的情況下就換掉了舊裝置，由於 App 商店不同，原則上無法還原購買。這種情況下，請寄電子郵件與我們聯絡。
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
      {
        id: "3f482442a7364d4f9b37b18b2a509e33",
        q: "我在 iPhone 上購買了高級版，在 Android 上也要另外購買嗎？",
        a: (
          <>
            <p>
              不需要。使用 App 的同步功能，不只是你寫的文章，高級版的狀態也會一起同步。因此，只要用同步功能把現在的裝置和新裝置連起來，不必另外購買，所有裝置都能使用高級版。不過，如果在沒有同步的情況下就換掉了舊裝置，由於 App 商店不同，原則上無法還原購買。這種情況下，請寄電子郵件與我們聯絡。
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "3382ce42ef0a4c7fa796c8bc9ffbeecc",
    numeral: "IV",
    title: "同步",
    items: [
      {
        id: "59a910bf36fd46e6a8eba24a8ef53e10",
        q: "iCloud 似乎無法同步。",
        a: (
          <>
            <p>
              iCloud 的檔案上傳與下載完全交由 iOS 控制。問題在於，iOS 有時會延後甚至暫停 iCloud 的上傳與下載，而 App 沒有辦法介入，因此同步也可能跟著延遲或停住。造成不便，非常抱歉。遇到這種情況時，請在裝置的 iCloud 設定中關閉 iCloud 雲碟，幾秒後再重新開啟。接著打開 Apple 的「檔案」App，確認 iCloud 雲碟裡的一般檔案是否正常顯示。如果都沒問題，請過幾分鐘後再到 PenCake App 中重新同步。
            </p>
            <p>
              如果希望同步更穩定，我們建議使用 Google Drive。Google Drive 的檔案上傳與下載可以完全由 App 控制，因此不會發生這種狀況。另外，使用 Google Drive 也能在 iOS 與 Android 之間，或 iOS 與 Windows 電腦之間同步。
            </p>
          </>
        ),
      },
      {
        id: "4d8cd19e491d4d3cbff47401ff614ae8",
        q: "已經同步到 Google Drive，但在 Google Drive 裡找不到檔案。",
        a: (
          <>
            <p>
              同步到 Google Drive 的資料，會儲存在你帳號 Google Drive 中的<code>應用程式資料夾</code>。這是專門存放 App 資料的隱藏資料夾，所以看不到裡面的內容，只能查看使用的容量。
            </p>
            <p>
              之所以存放在應用程式資料夾，而不是<code>使用者資料夾</code>，是為了盡可能安全地保管資料。如果存放在使用者資料夾，可能會不小心刪除或修改到檔案。
            </p>
            <p>
              使用 <a href="/zh-tw/download/desktop/">PenCake PC 版</a>，就能直接在電腦上寫作與編輯文章。
            </p>
          </>
        ),
      },
      {
        id: "d7d2d7281b60424c9874f49b17e14c8c",
        q: "我想查看同步到 Google Drive 的資料大小。",
        a: (
          <>
            <ol>
              <li>
                在電腦上打開 Google Drive 網站。 <a href="https://drive.google.com/">https://drive.google.com/</a>
              </li>
              <li>
                按右上角的 ⚙️<code>設定按鈕</code>。
              </li>
              <li>
                前往<code>設定</code> &gt; <code>管理應用程式</code>。
              </li>
              <li>畫面上會列出使用應用程式資料夾的 App。</li>
              <li>在 PenCake 名稱的正下方，會顯示同步資料的容量。</li>
            </ol>
            <Note>
              <strong>注意：</strong>如果在這裡按下<code>刪除隱藏的應用程式資料</code>，同步的資料將會被完全刪除！
            </Note>
          </>
        ),
      },
      {
        id: "9b2227c764c3428ca5d725ad16e6e158",
        q: "出現 [403] storageQuotaExceeded 錯誤。",
        a: (
          <p>
            這個錯誤表示你帳號的 Google Drive 容量已滿，因此無法同步。你可以在 <a href="https://myaccount.google.com/">Google 帳戶頁面</a>查看目前使用的容量。請注意，帳號的使用容量是合併所有 Google 服務一起計算的。
          </p>
        ),
      },
      {
        id: "91339f7f2b90484082cb1b518efb0733",
        q: "iPhone 和 Android 之間可以同步嗎？",
        a: (
          <p>
            可以。使用 Google Drive 同步，無論是哪種裝置都能同步。iCloud 只能在 Apple 裝置上使用，因此無法與 Android 同步，敬請見諒。
          </p>
        ),
      },
    ],
  },
  {
    id: "9e834c1d517040bfac35279cbafbbbd9",
    numeral: "V",
    title: "未來開發",
    items: [
      {
        id: "d3100075830a44dfa0fbd324467a2bde",
        q: "有推出 Windows 版或 Mac 版的計畫嗎？",
        a: (
          <>
            <p>
              有的，PenCake PC 版已經推出了！你可以在<a href="/zh-tw/download/desktop/">這裡</a>下載。
            </p>
            <p>
              目前仍是預覽版，部分功能可能尚未完整實作，敬請見諒。此外，PC 版僅提供給高級版使用者，免費使用者可以在功能受限的情況下試用。
            </p>
          </>
        ),
      },
      {
        id: "9e4480fc35c84ce7a8b45b43bf82542d",
        q: "沒有搜尋功能，很不方便。",
        a: (
          <p>
            身為一款筆記 App，卻還沒有搜尋功能，真的非常抱歉。我們正積極考慮將搜尋功能作為下一個加入的主要功能，會盡快讓大家使用。
          </p>
        ),
      },
      {
        id: "2fca6bfa7a014efabe4839fec04f32f3",
        q: "希望能有粗體、斜體、文字大小、文字顏色、螢光筆等格式功能。",
        a: (
          <>
            <p>
              粗體、斜體、螢光筆等格式功能現在已經可以使用了。在編輯畫面中，鍵盤正上方有格式工具列，將工具列橫向滑動一次，就會出現格式選項。
            </p>
            <p>
              PenCake 使用 <a href="https://zh.wikipedia.org/zh-tw/Markdown">Markdown</a> 設定文字格式。目前支援的格式有粗體、斜體、底線、刪除線、螢光筆、標題與分隔線。文字顏色目前尚未支援，但我們正積極考慮在未來加入。
            </p>
          </>
        ),
      },
      {
        id: "5aa02b8869924b7ba1832a1c6efa23f6",
        q: "希望能自由調整文章的順序。",
        a: (
          <p>
            自由調整文章順序的功能，我們一定會在未來加入。造成不便很抱歉，目前可以先依最新或最舊排序，再修改每篇文章的日期來調整順序。也推薦你依標題排序，並在標題前面加上 01、02 這樣的編號。
          </p>
        ),
      },
    ],
  },
];

export default function FaqZhTw() {
  return (
    <>
      <TopNav home="/zh-tw/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>說明</Kicker>
          <h1>常見問題</h1>
          <p className="pc-hero-sub">
            從文章的<wbr />隱私、<wbr />使用方式，<wbr />到高級版<wbr />與同步。
            <wbr />由打造&nbsp;PenCake&nbsp;的我們，<wbr />親自為你解答。
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-faq-contents">
          <nav className="pc-toc" aria-label="常見問題目錄">
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                <span className="pc-faq-toc-num">{s.numeral}</span>
                <span className="pc-toc-label">{s.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-toc-hint">{s.items.length} 個問題</span>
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
          <h2>問題<wbr />解決了嗎？</h2>
          <p className="pc-cta-sub">
            如果還有其他想問的，<wbr />歡迎隨時與我們聯絡 😀
          </p>
          <div className="pc-actions">
            <a className="pc-btn pc-btn-primary" href="mailto:pencake.app@gmail.com">
              寄信給我們
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/faq/" lang="zh-tw" />

      <GoogleAnalytics />
      <FaqDeepLinks />
    </>
  );
}
