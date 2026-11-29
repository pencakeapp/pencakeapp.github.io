import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Indonesian privacy policy — PrivacyEn/Ko's layout. The legacy
// Indonesian copy (content/id/privacy.json) is reworded into plain, neutral
// Indonesian clause for clause against the Korean policy — same clauses,
// same bold spans, nothing added or dropped — and, like the Korean policy,
// the targeted-ads line names no "third parties" ("untuk tujuan tersebut").
// The policy itself speaks of "pengguna" in the third person; the lines
// addressed to the reader (the pointer to Google's articles and the contact
// box) are imperatives with the pronoun dropped, as Indonesian does. The
// Firebase data categories stay in English, as in the Korean policy.
// Sections keep their legacy Notion block ids so #deep-links keep working
// (the legacy Indonesian page reused the English page's block ids).

const SECTIONS = [
  {
    id: "7fe5fd487a89427caad011c1d0597fea",
    numeral: "I",
    title: "Konten buatan pengguna",
  },
  {
    id: "6ba7cf1d63a74fee81ed9cfce146f5c8",
    numeral: "II",
    title: "Pengidentifikasi pengguna Google",
  },
  {
    id: "2b178af1318a402498db9f8e1c2c7f80",
    numeral: "III",
    title: "Informasi penggunaan produk yang dianonimkan",
  },
];

function PartHead({ section }) {
  return (
    <header className="pc-part-head" id={section.id}>
      <div className="pc-kicker-rule" />
      <h2>
        <span className="pc-part-num">{section.numeral}</span> · {section.title}
      </h2>
    </header>
  );
}

export default function PrivacyId() {
  return (
    <>
      <TopNav home="/id/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Datamu</Kicker>
          <h1>Kebijakan Privasi</h1>
          <p className="pc-hero-sub">
            Dokumen ini adalah kebijakan privasi PenCake yang dioperasikan oleh
            Diffathy&nbsp;Inc.
          </p>
          <p className="pc-prv-updated">
            Terakhir diperbarui: 29&nbsp;Desember 2020
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-prv-contents">
          <nav className="pc-toc" aria-label="Bagian kebijakan privasi">
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                <span className="pc-prv-toc-num">{s.numeral}</span>
                <span className="pc-toc-label">{s.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-toc-hint">→</span>
              </a>
            ))}
          </nav>
        </div>

        {/* ——— I. Konten buatan pengguna ——— */}
        <section className="pc-part" aria-label={SECTIONS[0].title}>
          <PartHead section={SECTIONS[0]} />
          <div className="pc-prose">
            <p>
              <strong>
                Semua konten yang dibuat pengguna di PenCake hanya disimpan di
                perangkat pengguna.
              </strong>{" "}
              PenCake tidak mengirimkan konten buatan pengguna ke server
              eksternal dan tidak menyimpannya di sana. PenCake tidak
              mengoperasikan server tersendiri untuk menyimpan konten buatan
              pengguna. Oleh karena itu, Diffathy Inc tidak memiliki ataupun
              mengumpulkan konten buatan pengguna.
            </p>
            <h3 id="74459fda42894a4699e5a237d11fe8ba">
              Saat menggunakan fitur sinkronisasi
            </h3>
            <p>
              Jika pengguna menggunakan fitur sinkronisasi yang disediakan
              PenCake, konten buatan pengguna tidak hanya disimpan di perangkat
              pengguna,{" "}
              <strong>
                tetapi juga di penyimpanan cloud pihak ketiga, pada akun milik
                pengguna sendiri.
              </strong>{" "}
              Tidak ada konten pengguna yang disimpan di tempat lain.
            </p>
            <p>
              Jika pengguna memiliki beberapa perangkat dan setiap perangkat
              terhubung ke penyimpanan cloud dari akun yang sama untuk
              sinkronisasi, konten pengguna yang sama akan tersimpan di semua
              perangkat.
            </p>
            <p>
              Penyimpanan cloud yang dapat disinkronkan dengan PenCake meliputi
              iCloud Drive dan Google Drive. Kebijakan privasi untuk
              masing-masing penyimpanan cloud diatur oleh perjanjian antara
              setiap penyedia layanan dan pengguna.
            </p>
          </div>
        </section>

        {/* ——— II. Pengidentifikasi pengguna Google ——— */}
        <section className="pc-part" aria-label={SECTIONS[1].title}>
          <PartHead section={SECTIONS[1]} />
          <div className="pc-prose">
            <p>
              Saat pengguna masuk ke Google Drive untuk mengatur sinkronisasi,
              Google mengumpulkan pengidentifikasi pengguna untuk mengelola
              autentikasi OAuth. Panduan resmi dari Google mengenai hal ini
              dapat dilihat di{" "}
              <a href="https://developers.google.com/identity/sign-in/ios/app-privacy">
                dokumen ini
              </a>
              .
            </p>
          </div>
        </section>

        {/* ——— III. Informasi penggunaan produk yang dianonimkan ——— */}
        <section className="pc-part" aria-label={SECTIONS[2].title}>
          <PartHead section={SECTIONS[2]} />
          <div className="pc-prose">
            <p>
              Untuk meningkatkan produk melalui analisis statistik pengguna dan
              analisis penggunaan fitur produk, PenCake menggunakan{" "}
              <a href="https://firebase.google.com/docs/analytics">
                Firebase Analytics
              </a>
              , layanan yang disediakan Google. PenCake juga menggunakan{" "}
              <a href="https://firebase.google.com/docs/crashlytics">
                Firebase Crashlytics
              </a>{" "}
              untuk menganalisis penghentian aplikasi yang tidak normal. Selain
              itu, untuk konfigurasi jarak jauh produk, PenCake menggunakan{" "}
              <a href="https://firebase.google.com/docs/remote-config">
                Firebase Remote Config
              </a>
              . Layanan-layanan ini mengumpulkan informasi penggunaan produk
              yang dianonimkan dan tidak terhubung dengan identitas pengguna.
              Kami tidak menggunakan informasi ini untuk tujuan apa pun selain
              yang dijelaskan di atas. Misalnya, kami tidak menggunakan
              informasi yang dikumpulkan untuk iklan bertarget dan tidak
              memberikannya untuk tujuan tersebut.
            </p>
            <p>
              Informasi yang dikumpulkan oleh masing-masing layanan adalah
              sebagai berikut.
            </p>
            <h3 id="f6f32c881fb643818840cbfcc27ef62d">
              Informasi yang dikumpulkan oleh semua layanan
            </h3>
            <p>Model perangkat, OS, ID bundle aplikasi, platform pengembangan</p>
            <h3 id="71b5ff8ac3614dae8711d62c5fea41f6">Firebase Analytics</h3>
            <p>
              Peristiwa interaksi dengan produk, seperti peluncuran aplikasi,
              pembaruan aplikasi, dan durasi sesi.
            </p>
            <p>
              Pengidentifikasi instans aplikasi, alamat IP yang dianonimkan,
              dll.
            </p>
            <p>Vendor identifier (iOS), Advertising ID (Android)</p>
            <h3 id="a52adc6a9d304702b7794f03536abbf3">Firebase Crashlytics</h3>
            <p>
              Informasi terkait crash aplikasi (stack traces, relevant
              application state, custom keys, logs)
            </p>
            <h3 id="5a4fe875af0d460b8d9284d797683515">Firebase Remote Config</h3>
            <p>Tidak ada informasi tambahan yang dikumpulkan.</p>
            <p>
              Untuk detail lebih lanjut, lihat dua artikel dari Google di bawah
              ini.
            </p>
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
          <h2>Ada pertanyaan?</h2>
          <p className="pc-cta-sub">
            💁🏻 Jika ada pertanyaan, silakan hubungi kami lewat email.
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              Kirim email
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/privacy/" lang="id" />

      <GoogleAnalytics />
    </>
  );
}
