import GoogleAnalytics from "@/components/GoogleAnalytics";
import MobileDownloadRedirect from "@/components/MobileDownloadRedirect";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";

// Redesigned Indonesian landing page — the same layout and copy as HomeEn,
// rewritten in natural Indonesian (the warm informal "kamu"/"-mu" of the
// app's Indonesian locale, with the pronoun dropped in imperatives; the
// app's terms: cerita, tulisan, Sampah, Premium). Indonesian is set in
// Latin type, so none of the CJK phrase-break machinery of the Japanese
// and Chinese pages is needed.

// 항목마다 .webp 와 .jpg 가 짝으로 존재한다 — 둘 다 `npm run screenshots`
// (scripts/make-screenshots.sh) 가 만든다. 짝이 어긋나지 않도록 확장자는
// 여기에 적지 않는다.
// TODO: 인도네시아어 스크린샷이 준비될 때까지 영어판(screenshot_N)을 복사한
// 임시 이미지다. Figma 원본을 레포 루트의 temp/id/ 에 두고 site/ 에서
// `npm run screenshots -- -l id -i ../temp/id --install` 을 실행하면
// 같은 이름에 덮어쓴다. (-i 로 언어별 폴더를 지정해야 한다 — 기본 입력
// 폴더 temp/ 에는 다른 언어 원본이 있어 번호가 겹치면 스크립트가 멈춘다.)
const SCREENSHOTS = [
  { base: "/assets/images/appstore/screenshot_1_id", alt: "Aplikasi PenCake — daftar jurnal yang rapi dan minimalis" },
  { base: "/assets/images/appstore/screenshot_2_id", alt: "Aplikasi PenCake — tulisan jurnal panjang dengan tipografi serif yang elegan" },
  { base: "/assets/images/appstore/screenshot_3_id", alt: "Aplikasi PenCake — halaman jurnal dengan foto" },
  { base: "/assets/images/appstore/screenshot_4_id", alt: "Aplikasi PenCake — editor bebas gangguan" },
  { base: "/assets/images/appstore/screenshot_5_id", alt: "Aplikasi PenCake — cerita yang menata pikiranmu" },
  { base: "/assets/images/appstore/screenshot_6_id", alt: "Aplikasi PenCake — sinkronisasi antarperangkat" },
  { base: "/assets/images/appstore/screenshot_7_id", alt: "Aplikasi PenCake — tema untuk setiap suasana hati" },
  { base: "/assets/images/appstore/screenshot_8_id", alt: "Aplikasi PenCake — font bergaya tulisan tangan" },
];

const FEATURES = [
  {
    emoji: "🌿",
    title: "Minimalis, tapi andal",
    body: "Antarmuka yang bersih dan tertata rapi, memberi ruang untuk fokus dan berkreasi.",
  },
  {
    emoji: "🖋️",
    title: "Menulis tanpa hambatan",
    body: "Buka dan langsung menulis. Semuanya tetap lancar dan responsif, bahkan untuk tulisan yang sangat panjang.",
  },
  {
    emoji: "📚",
    title: "Tertata dalam cerita",
    body: "Kelompokkan tulisan yang saling berkaitan ke dalam cerita: jurnal harian, catatan bacaan, novel yang sedang ditulis.",
  },
  {
    emoji: "☁️",
    title: "Di mana saja, kapan saja",
    body: "Sinkronisasi mulus di iOS, Android, macOS, dan Windows. Lanjutkan menulis di mana pun inspirasi datang.",
  },
  {
    emoji: "🔒",
    title: "Aman dan pribadi",
    body: "Simpan otomatis, riwayat versi, pemulihan dari sampah, dan kunci Face ID / Touch ID. Tulisanmu tetap milikmu.",
  },
  {
    emoji: "📖",
    title: "Dari jurnal hingga novel",
    body: "Markdown, jumlah kata dan karakter, gambar, dan pratinjau — untuk jurnal, blog, novel, dan fanfiksi.",
  },
];

// Real App Store reviews — excerpted at sentence boundaries and translated
// into Indonesian from the original language by us. The master set's one
// Indonesian review is not used: its star rating is unverified. Reviewer
// nicknames are deliberately left out: these are quoted without the
// writers' consent, so cards carry the storefront country, date, and stars
// instead. Dates follow the app's Indonesian date format, without the time.
const REVIEWS = [
  {
    title: "Indah, minimalis, dan fokus",
    date: "Kam, 18 Jan 2024",
    body: "Saya sempat melihat-lihat, mengunduh, dan mencoba beberapa aplikasi menulis sebelum menemukan yang ini. Banyak aplikasi lain akhirnya terlalu penuh, baik fiturnya maupun tampilannya; PenCake justru berfokus pada keindahan alami teks dan tulisan. Ini memberi ruang untuk sekadar fokus menulis. Sungguh rehat yang menyenangkan di tengah kebanyakan aplikasi masa kini yang berlomba merebut perhatian. Saya rekomendasikan 100%.",
    source: "Amerika Serikat",
    stars: 5,
  },
  {
    title: "Favorit saya sejak lama",
    date: "Jum, 10 Jul 2026",
    body: "Saya sudah memakainya hampir tujuh tahun, dan beberapa tahun terakhir dengan versi Premium yang tersinkronisasi dengan PC saya. Saya sudah mencoba banyak aplikasi, tapi yang inilah favorit saya, jauh mengungguli yang lain. Desainnya yang sederhana dan indah benar-benar membuat saya ingin menulis. Tentu saja, aplikasi ini juga sangat berguna untuk mencatat. Saya akan senang jika pembaruan berikutnya memungkinkan tulisan di dalam satu cerita diurutkan ulang dengan bebas.",
    source: "Jepang",
    stars: 5,
  },
  {
    title: "Pengalaman yang luar biasa!",
    date: "Sen, 23 Mar 2026",
    body: "Tampilannya rapi dan cantik, dan semuanya mudah digunakan, jadi saya cepat terbiasa menulis — saya jadi ingin terus membuka aplikasi ini. Sudah lama saya ingin menulis, tapi selalu malas; menulis di sini memberi rasa pencapaian yang nyata.",
    source: "Taiwan",
    stars: 5,
  },
  {
    title: "Hebat",
    date: "Kam, 6 Feb 2025",
    body: "Saya suka aplikasi dengan tampilan bersih. Yang ini sangat indah, dan meski terlihat begitu sederhana, fiturnya banyak. Menunya dirancang dengan baik, dan cara berpindah antarcatatan serta gestur geser yang mempercepat semuanya sangat bagus. Font-nya cantik, tampilannya bergaya, dan aplikasinya praktis. Kelebihan lainnya adalah opsi pembelian seumur hidup. Sepadan dengan harganya.",
    source: "Brasil",
    stars: 5,
  },
  {
    title: "Wunderbar!",
    date: "Sab, 15 Okt 2022",
    body: "Saya mencari desain yang sederhana serta fitur yang berguna tanpa berlebihan, dan saya menemukannya di sini. Aplikasi ini begitu fokus dan, dalam kesederhanaannya, benar-benar indah. Hebat!",
    source: "Jerman",
    stars: 5,
  },
  {
    title: "Aplikasi terbaik",
    date: "Sab, 25 Jul 2026",
    body: "Sungguh… saya sudah memakainya sejak pertama kali dirilis. Ini juga aplikasi pertama yang saya beli, waktu saya masih di bawah umur. Saya tidak pernah menyesal. Menulis telah menyelamatkan saya, dan sampai sekarang menulis tetap jadi hobi saya. Terima kasih banyak sudah membuat aplikasi seperti ini.",
    source: "Korea Selatan",
    stars: 5,
  },
];

const RESOURCES = [
  { emoji: "❓", label: "Pertanyaan umum", href: "/id/faq/", hint: "→" },
  { emoji: "👩🏻‍💻", label: "Format teks: panduan Markdown", href: "/id/guide/markdown/", hint: "→" },
  { emoji: "🛡️", label: "Kebijakan privasi", href: "/id/privacy/", hint: "→" },
  { emoji: "📩", label: "Kirim email", href: "mailto:pencake.app@gmail.com", hint: "pencake.app@gmail.com" },
];

function Stars({ n }) {
  return (
    <span className="pc-stars" aria-label={`${n} dari 5 bintang`}>
      {"★".repeat(n)}
      {"☆".repeat(5 - n)}
    </span>
  );
}

function DownloadButtons() {
  return (
    <>
      <div className="pc-actions">
        {/* data attribute, not an id: this block is rendered twice
            (hero + closing CTA), and MobileDownloadRedirect has to reach
            both of them. */}
        <a className="pc-btn pc-btn-primary" data-download-mobile href="/id/download/mobile/">
          Unduh aplikasi seluler
        </a>
        <a className="pc-btn pc-btn-ghost" href="/id/download/desktop/">
          Unduh untuk desktop
        </a>
      </div>
      <p className="pc-platforms">iOS · Android · macOS · Windows</p>
    </>
  );
}

export default function HomeId() {
  return (
    <>
      <main>
        {/* ——— Hero ——— */}
        <header className="pc-hero">
          <div className="pc-wordmark pc-rise">
            PenCake<span className="pc-cursor">|</span>
          </div>
          <h1 className="pc-rise pc-rise-2">Ruang minimalis yang indah untuk pikiranmu.</h1>
          <p className="pc-hero-sub pc-rise pc-rise-3">
            Jurnal harian, catatan singkat, atau novel yang selama ini ingin
            kamu tulis: semuanya punya tempat di PenCake, aplikasi menulis
            sederhana yang telah diunduh 2,8&nbsp;juta kali di seluruh dunia
            sejak 2018.
          </p>
          <div className="pc-rise pc-rise-4">
            <DownloadButtons />
          </div>
        </header>

        {/* ——— Screenshots ——— */}
        <section className="pc-shots-band" aria-label="Tangkapan layar aplikasi PenCake">
          <div className="pc-shots">
            {SCREENSHOTS.map((shot, i) => (
              <figure className="pc-shot" key={shot.base}>
                <picture>
                  <source srcSet={`${shot.base}.webp`} type="image/webp" />
                  <img
                    src={`${shot.base}.jpg`}
                    alt={shot.alt}
                    width="828"
                    height="1534"
                    loading={i < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </picture>
              </figure>
            ))}
          </div>
          <p className="pc-shots-hint">Geser untuk melihat lainnya →</p>
        </section>

        {/* ——— Why PenCake ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Mengapa PenCake</Kicker>
            <h2>Tanpa kekacauan, tanpa kebisingan — hanya kamu dan ceritamu.</h2>
            <p className="pc-lead">
              PenCake mengembalikan menulis ke hal yang paling penting: halaman
              yang bersih, tipografi yang elegan, dan ruang untuk berpikir.
              Menulis di sini terasa sealami menulis di buku sungguhan.
            </p>
            <div className="pc-features">
              {FEATURES.map((f) => (
                <div className="pc-feature" key={f.title}>
                  <div className="pc-feature-emoji" aria-hidden="true">
                    {f.emoji}
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
            <p className="pc-finenote">
              Beberapa fitur — sinkronisasi otomatis, versi desktop, tema, dan
              font lanjutan — termasuk dalam PenCake Premium. Saat ini Markdown
              mendukung huruf tebal, miring, garis bawah, coret, sorotan, judul,
              dan garis horizontal.
            </p>
          </div>
        </section>

        {/* ——— Reviews ——— */}
        <section className="pc-section">
          <div className="pc-container-wide">
            <Kicker>Surat dari pengguna kami</Kicker>
            <h2>PenCake tersayang,</h2>
            <p className="pc-rating">
              <Stars n={5} /> Ulasan bintang lima dari seluruh dunia
            </p>
            <div className="pc-reviews">
              {REVIEWS.map((r) => (
                <article className="pc-review" key={r.title}>
                  <h3>{r.title}</h3>
                  <div className="pc-review-date">{r.date}</div>
                  <p>{r.body}</p>
                  <div className="pc-review-meta">
                    <span className="pc-review-author">{r.source}</span>
                    <Stars n={r.stars} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ——— CTA ——— */}
        <section className="pc-cta">
          <h2>Ceritamu sedang menunggu.</h2>
          <p className="pc-cta-sub">
            Unduh PenCake gratis dan mulai menulis dalam hitungan detik.
          </p>
          <DownloadButtons />
        </section>

        {/* ——— Learn more ——— */}
        <section className="pc-section">
          <div className="pc-container">
            <Kicker>Pelajari lebih lanjut</Kicker>
            <nav className="pc-toc" aria-label="Panduan dan kebijakan">
              {RESOURCES.map((r) => (
                <a href={r.href} key={r.label}>
                  <span className="pc-toc-emoji" aria-hidden="true">
                    {r.emoji}
                  </span>
                  <span className="pc-toc-label">{r.label}</span>
                  <span className="pc-toc-leader" />
                  <span className="pc-toc-hint">{r.hint}</span>
                </a>
              ))}
            </nav>
          </div>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/" lang="id" />

      <GoogleAnalytics />
      <MobileDownloadRedirect lang="id" />
    </>
  );
}
