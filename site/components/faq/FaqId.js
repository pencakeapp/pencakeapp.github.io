import GoogleAnalytics from "@/components/GoogleAnalytics";
import FaqDeepLinks from "@/components/faq/FaqDeepLinks";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Indonesian FAQ — FaqEn's layout and meaning, rewritten from the
// legacy id page (content/id/faq.json) into warm, plain Indonesian (the
// informal "kamu"/"-mu" of the app's Indonesian locale, with the pronoun
// dropped in imperatives) with the app's own id UI labels (cerita, tulisan,
// Menu utama, daftar cerita, Sampah, Riwayat Versi, "Tekan dan tahan"…).
// Sections and questions keep the legacy id Notion block ids — the
// Indonesian export reused the English page's ids, so they match FaqEn — so
// existing #deep-links continue to work: the app's id build links to the
// Google Drive files question (#f6052d5960f44f80a9d203216e2c6b65).
// A no-break space (&nbsp; in JSX text) joins a number to "hari".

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
    id: "9d4304c7231f4ecb90e29942f0ae83ad",
    numeral: "I",
    title: "Umum",
    items: [
      {
        id: "3e6eaae9d0c94152b74454560d5c36f4",
        q: "Apakah orang lain bisa melihat tulisanku?",
        a: (
          <p>
            Tidak, tidak ada orang lain yang bisa melihat tulisanmu. PenCake
            tidak mengunggah isi tulisanmu ke server mana pun — semuanya hanya
            disimpan di perangkatmu. Jadi, kamu bisa menulis apa saja, bahkan
            hal-hal pribadi, tanpa khawatir dibaca orang lain. Ini salah satu
            fitur terpenting PenCake. Saat kamu memakai sinkronisasi pun,
            file-mu hanya disimpan di akun Google Drive atau iCloud milikmu
            sendiri. Tidak ada orang lain yang bisa mengaksesnya, termasuk
            kami.
          </p>
        ),
      },
      {
        id: "ed9bf12a61484060ac568091d4e58663",
        q: "Bisakah aku memakai aplikasi ini di beberapa perangkat dengan akun yang sama?",
        a: (
          <p>
            Ya, bisa. Dengan fitur sinkronisasi di aplikasi, kamu bisa
            menghubungkan beberapa perangkat lewat akun penyimpanan cloud yang
            sama. Saat ini PenCake mendukung Google Drive dan iCloud. Jika kamu
            memakai Google Drive, sinkronisasi juga bisa berjalan di berbagai
            platform, termasuk Android, iOS, Windows, dan macOS.
          </p>
        ),
      },
      {
        id: "4be845820ec9490b93617301bc91c98c",
        q: "Apakah tulisanku akan hilang jika aku ganti ponsel atau menghapus aplikasi?",
        a: (
          <>
            <p>
              Ya, jika kamu tidak memakai fitur sinkronisasi, semua tulisanmu
              akan hilang. Ini karena tulisanmu tidak diunggah ke server mana pun —
              semuanya hanya disimpan di perangkatmu. Karena itu, kami sangat
              menyarankan kamu mengaktifkan sinkronisasi.
            </p>
            <p>
              Jika kamu memakai sinkronisasi, tulisanmu dicadangkan ke
              penyimpanan cloud pilihanmu, misalnya Google Drive. Jadi,
              meskipun kamu ganti ponsel atau memasang ulang aplikasi, kamu bisa
              memulihkan semua tulisanmu dengan menghubungkan kembali akun cloud
              yang sama.
            </p>
            <Note>
              Di versi gratis, hanya tersedia sinkronisasi manual. Jadi, kami
              sarankan kamu mengetuk tombol <code>Sinkronkan Sekarang</code>{" "}
              secara berkala agar datamu selalu diperbarui.
            </Note>
          </>
        ),
      },
      {
        id: "ae5c6615b9944c999f8298954a4e4f40",
        q: "Aku lupa kode sandiku.",
        a: (
          <>
            <p>Jangan khawatir — kirim saja email ke kami, dan kami akan membantumu memulihkannya.</p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "001fcb85b41b4d6ba812be4328cd437e",
    numeral: "II",
    title: "Cara penggunaan",
    items: [
      {
        id: "ea8493f483de43d4b6426aa4424ffd94",
        q: "Bisakah aku memulihkan tulisan yang sudah dihapus?",
        a: (
          <p>
            Ya. Tulisan yang dihapus dipindahkan sementara ke Sampah dan bisa
            dipulihkan dalam 30&nbsp;hari. Setelah 30&nbsp;hari, tulisan itu
            dihapus secara permanen. Untuk melihat Sampah, tekan dan tahan
            tombol <code>menu utama</code> agar <code>daftar cerita</code>{" "}
            terbuka, lalu ketuk tombol <code>menu</code> di pojok kanan atas
            layar.
          </p>
        ),
      },
      {
        id: "6006864c1f8d4a9e8e3a88bc7c96d9ae",
        q: "Aku tidak bisa menemukan Sampah.",
        a: (
          <p>
            Untuk melihat Sampah, tekan dan tahan tombol <code>menu utama</code>{" "}
            agar <code>daftar cerita</code> terbuka. Lalu, ketuk tombol{" "}
            <code>menu</code> di pojok kanan atas. Tulisan yang dihapus
            disimpan di Sampah selama 30&nbsp;hari sebelum dihapus secara
            permanen.
          </p>
        ),
      },
      {
        id: "884e67945f2a431da2ca47c062f5c1c1",
        q: "Aku tidak sengaja mengedit tulisan. Bisakah aku kembali ke versi sebelumnya?",
        a: (
          <p>
            Ya, bisa. Ketuk tombol <code>menu</code> di pojok kanan bawah{" "}
            <code>layar tulisan</code> untuk membuka <code>Riwayat Versi</code>.
            Di sana, kamu bisa melihat semua perubahan pada tulisan itu dan,
            jika perlu, kembali ke versi sebelumnya. Riwayat perubahan disimpan
            selama 3&nbsp;hari di versi gratis dan 90&nbsp;hari di versi
            Premium.
          </p>
        ),
      },
      {
        id: "7705a65e95ef48cf8f02354605b45fdb",
        q: "Bisakah aku mengubah cara tulisan diurutkan?",
        a: (
          <p>
            Ya. Untuk mengubahnya, tekan dan tahan judul cerita. Saat
            ini tersedia empat pilihan pengurutan: judul A–Z, judul Z–A,
            terbaru dulu, dan terlama dulu. Kami juga berencana menambahkan
            pengurutan berdasarkan waktu terakhir diedit dan berdasarkan nomor.
            Menyusun ulang tulisan secara manual belum bisa dilakukan untuk
            saat ini, tetapi kami berharap bisa menghadirkannya di pembaruan
            mendatang.
          </p>
        ),
      },
      {
        id: "4732421313f04af38721f3fce4fb79f6",
        q: "Bisakah aku mengubah urutan cerita?",
        a: (
          <p>
            Ya. Tekan dan tahan tombol <code>menu utama</code> untuk membuka{" "}
            <code>daftar cerita</code>. Setelah itu, tekan dan tahan judul
            cerita, lalu seret untuk menyusun daftar sesukamu.
          </p>
        ),
      },
      {
        id: "3bb1654e8fa541d4aa95dc162c2d2fc1",
        q: "Bagaimana cara cepat berpindah ke cerita tertentu?",
        a: (
          <p>
            Tekan dan tahan tombol <code>menu utama</code> untuk membuka{" "}
            <code>daftar cerita</code>. Lalu, ketuk judul cerita yang ingin
            kamu buka. Di sana kamu juga bisa mengubah urutan cerita: tekan dan
            tahan judul cerita, lalu seret ke posisi baru.
          </p>
        ),
      },
      {
        id: "7d43cf87e1264d76839abb743b9e243d",
        q: "Bisakah aku mengelompokkan cerita ke dalam folder?",
        a: (
          <p>
            Ya, PenCake mendukung folder. Tekan dan tahan tombol{" "}
            <code>menu utama</code> untuk membuka <code>daftar cerita</code>.
            Ketuk tombol <code>+</code> di pojok kiri atas untuk membuat folder
            baru. Setelah folder dibuat, kamu bisa memindahkan cerita ke
            dalamnya: tekan dan tahan judul cerita, lalu seret ke bawah folder
            itu. Ketuk folder untuk menciutkan atau meluaskannya.
          </p>
        ),
      },
      {
        id: "77c7e2dc521a424a97a2a1ed77fcdd7e",
        q: "Bagaimana cara mengedit atau menghapus folder?",
        a: <p>Cukup geser folder ke kiri atau ke kanan untuk mengedit atau menghapusnya.</p>,
      },
      {
        id: "06d7df01fb1b4642bce45038d3384935",
        q: "Bagaimana cara menghapus cerita?",
        a: (
          <p>
            Kamu bisa menghapus cerita lewat <code>Menu utama</code> &gt;{" "}
            <code>Cerita Ini</code> &gt; <code>Hapus Cerita</code>. Semua
            tulisan di dalam cerita itu akan dipindahkan ke Sampah dan disimpan
            di sana selama 30&nbsp;hari. Setelah itu, tulisan-tulisan tersebut
            dihapus secara permanen.
          </p>
        ),
      },
    ],
  },
  {
    id: "c5928561d29146958c50dc4327bc930a",
    numeral: "III",
    title: "Memulihkan Premium",
    items: [
      {
        id: "26345e7e73684fe9960f61938d896009",
        q: "Saat aku mencoba memulihkan pembelian, muncul pesan bahwa riwayat pembelian tidak ditemukan.",
        a: (
          <>
            <p>
              Di Android, jika ada beberapa akun Google yang terdaftar di
              perangkatmu, sistem mungkin tidak bisa mengambil riwayat pembelian
              yang benar dari Google Play. Untuk mengatasinya, hapus sementara
              semua akun lain kecuali akun yang kamu pakai untuk membeli, lalu
              coba pulihkan lagi. Mohon maaf atas ketidaknyamanannya. Masalah
              ini berkaitan dengan cara Google Play menangani beberapa akun. 🙏
            </p>
            <p>
              Jika kamu pindah dari Android ke iPhone (atau sebaliknya), perlu
              kamu ketahui bahwa pembelian tidak bisa dipindahkan antarplatform
              karena toko aplikasinya berbeda. Namun, jika kamu memakai fitur
              sinkronisasi, kamu tetap bisa menggunakan Premium di perangkat
              barumu tanpa membeli lagi.
            </p>
          </>
        ),
      },
      {
        id: "5727cbaccd894c9fbef68f7dc3eba25f",
        q: "Aku sudah membeli Premium. Apakah aku harus membelinya lagi untuk setiap perangkat?",
        a: (
          <>
            <p>
              Tidak perlu. Jika kamu memakai fitur sinkronisasi di aplikasi,
              bukan hanya tulisanmu yang ikut disinkronkan, tetapi juga status
              Premium-mu. Dengan menautkan perangkatmu saat ini ke perangkat
              lain lewat sinkronisasi, kamu bisa memakai Premium di semua
              perangkatmu tanpa membeli lagi.
            </p>
            <p>
              Meskipun tidak memakai sinkronisasi, kamu tetap bisa memulihkan
              Premium tanpa membayar lagi lewat fitur pemulihan pembelian —
              dari satu perangkat Android ke perangkat Android lain, atau dari
              satu perangkat Apple ke perangkat Apple lain. Caranya, buka{" "}
              <code>Menu</code> &gt; <code>Pengaturan</code> &gt;{" "}
              <code>Premium</code>, lalu ketuk tombol <code>Pulihkan</code> di
              pojok kanan atas.
            </p>
          </>
        ),
      },
      {
        id: "f403f6cd04b147d290554dc4cd812de7",
        q: "Aku membeli Premium di Android. Apakah aku harus membelinya lagi di iPhone?",
        a: (
          <>
            <p>
              Tidak. Jika kamu memakai fitur sinkronisasi di aplikasi, tulisan
              dan status Premium-mu akan ikut terbawa. Dengan menautkan
              perangkatmu saat ini ke perangkat baru lewat sinkronisasi, kamu
              bisa memakai Premium di semua platform tanpa membeli ulang. Namun,
              jika kamu sudah telanjur menjual atau menyingkirkan perangkat lamamu tanpa
              menyinkronkannya, pembelian tidak bisa dipindahkan antarplatform
              karena toko aplikasinya berbeda. Dalam hal ini, silakan hubungi
              kami lewat email agar kami bisa membantu.
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
      {
        id: "e40902ffa83e445a91e25d202af0bc07",
        q: "Aku membeli Premium di iPhone. Apakah aku harus membelinya lagi di Android?",
        a: (
          <>
            <p>
              Tidak. Jika kamu memakai fitur sinkronisasi di aplikasi, tulisan
              dan status Premium-mu akan ikut terbawa. Dengan menautkan
              perangkatmu saat ini ke perangkat baru lewat sinkronisasi, kamu
              bisa memakai Premium di semua platform tanpa membeli ulang. Namun,
              jika kamu sudah telanjur menjual atau menyingkirkan perangkat lamamu tanpa
              menyinkronkannya, pembelian tidak bisa dipindahkan antarplatform
              karena toko aplikasinya berbeda. Dalam hal ini, silakan hubungi
              kami lewat email agar kami bisa membantu.
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "a5a50884547d4f5eb0e872666dfb6d29",
    numeral: "IV",
    title: "Sinkronisasi",
    items: [
      {
        id: "078a22a774684838a0d37fd5af37656b",
        q: "Sinkronisasi iCloud sepertinya tidak berfungsi. Apa yang harus kulakukan?",
        a: (
          <>
            <p>
              Sinkronisasi iCloud sepenuhnya dikelola oleh iOS, termasuk proses
              unggah dan unduh file. Sayangnya, iOS terkadang menunda atau
              bahkan menjeda transfer ini. Karena aplikasi tidak bisa
              mengendalikan hal tersebut, sinkronisasi bisa tampak tertunda
              atau macet.
            </p>
            <p>Mohon maaf atas ketidaknyamanannya. Berikut yang bisa kamu coba:</p>
            <ol>
              <li>
                Buka pengaturan iCloud di perangkatmu, matikan iCloud Drive,
                tunggu beberapa detik, lalu nyalakan lagi.
              </li>
              <li>
                Buka aplikasi “File” dan pastikan file lain milikmu di iCloud
                Drive muncul seperti biasa.
              </li>
              <li>
                Jika semuanya tampak normal, tunggu beberapa menit, lalu coba
                sinkronkan lagi di aplikasi PenCake.
              </li>
            </ol>
            <p>
              Kalau kamu ingin sinkronisasi yang lebih stabil, kami sarankan
              Google Drive. Berbeda dengan iCloud, Google Drive memungkinkan
              aplikasi mengelola langsung proses unggah dan unduh file, sehingga
              masalah ini tidak terjadi. Selain itu, dengan Google Drive kamu
              bisa menyinkronkan tulisanmu tidak hanya antara iOS dan Android,
              tetapi bahkan dengan PC Windows.
            </p>
          </>
        ),
      },
      {
        id: "f6052d5960f44f80a9d203216e2c6b65",
        q: "Aku sudah menyinkronkan tulisanku ke Google Drive, tapi tidak melihat file apa pun di sana. Kenapa?",
        a: (
          <>
            <p>
              Data yang disinkronkan ke Google Drive disimpan di{" "}
              <code>Folder Data Aplikasi</code>, area tersembunyi di dalam
              Google Drive-mu. Kamu tidak akan melihat file-nya secara langsung,
              tetapi kamu bisa memeriksa berapa banyak ruang penyimpanan yang
              dipakai.
            </p>
            <p>
              Kami memakai folder ini, bukan <code>Folder Pengguna</code> biasa,
              untuk menjaga datamu tetap aman: jika disimpan di folder pengguna,
              datamu bisa terhapus atau berubah tanpa sengaja.
            </p>
            <p>
              Dengan{" "}
              <a href="/id/download/desktop/">aplikasi desktop PenCake</a>, kamu
              bisa menulis dan mengedit tulisan langsung di komputer.
            </p>
          </>
        ),
      },
      {
        id: "b426de7b41b64df78c013b6ca99813f0",
        q: "Bagaimana cara memeriksa ukuran data yang disinkronkan ke Google Drive?",
        a: (
          <>
            <ol>
              <li>
                Buka Google Drive di browser komputermu:{" "}
                <a href="https://drive.google.com/">https://drive.google.com/</a>
              </li>
              <li>
                Klik ikon ⚙️ <code>Setelan</code> di pojok kanan atas.
              </li>
              <li>
                Pilih <code>Setelan</code> &gt; <code>Kelola aplikasi</code>.
              </li>
              <li>Kamu akan melihat daftar aplikasi yang memakai Folder Data Aplikasi.</li>
              <li>Di bawah PenCake, akan tampil berapa banyak data yang terpakai.</li>
            </ol>
            <Note>
              <strong>PERHATIAN:</strong> Jika kamu mengeklik{" "}
              <code>Hapus data aplikasi tersembunyi</code> di sini, semua data
              yang sudah disinkronkan akan dihapus secara permanen!
            </Note>
          </>
        ),
      },
      {
        id: "1babefd5663c4d10ade889a399fb87bb",
        q: "Muncul pesan kesalahan [403] storageQuotaExceeded. Apa artinya?",
        a: (
          <p>
            Pesan ini berarti sinkronisasi tidak bisa dilanjutkan karena
            penyimpanan Google Drive-mu sudah penuh. Kamu bisa memeriksa
            pemakaian penyimpananmu saat ini di{" "}
            <a href="https://myaccount.google.com/">halaman Akun Google-mu</a>.
            Perlu diingat, semua layanan Google (seperti Gmail, Google Foto,
            dan Drive) berbagi ruang penyimpanan yang sama.
          </p>
        ),
      },
      {
        id: "025e3bfb40a54a418e6a3f3def0a01a0",
        q: "Bisakah aku menyinkronkan tulisan antara iPhone dan Android?",
        a: (
          <p>
            Ya, bisa. Jika kamu memakai Google Drive, sinkronisasi bisa berjalan
            di iPhone maupun Android. Namun, iCloud hanya tersedia di perangkat
            Apple, jadi tidak bisa dipakai untuk sinkronisasi dengan Android.
          </p>
        ),
      },
    ],
  },
  {
    id: "1bcb2acb5dd040d8a7c43a8ab9bebcdb",
    numeral: "V",
    title: "Rencana ke depan",
    items: [
      {
        id: "1f4c495fba834a5ebfad53edcedfb4d1",
        q: "Apakah ada rencana merilis versi untuk PC atau Mac?",
        a: (
          <>
            <p>
              Ya — versi desktop PenCake sudah tersedia! Kamu bisa mengunduhnya{" "}
              <a href="/id/download/desktop/">di sini</a>.
            </p>
            <p>
              Perlu diingat, ini masih versi pratinjau, bukan versi final, jadi
              beberapa fitur mungkin belum lengkap. Selain itu, aplikasi desktop
              khusus untuk pengguna Premium, tetapi pengguna versi gratis bisa
              mencobanya dengan fitur terbatas.
            </p>
          </>
        ),
      },
      {
        id: "79ebd8aa2d914a87b144f8f8c838750d",
        q: "Belum adanya pencarian di dalam tulisan cukup merepotkan. Apakah fitur ini akan ditambahkan?",
        a: (
          <p>
            Kami mengerti — memang bisa menjengkelkan kalau belum ada fitur
            pencarian di dalam tulisan. Kami sedang mempertimbangkannya dengan
            serius sebagai salah satu fitur besar berikutnya dan akan berusaha
            sebaik mungkin agar fitur ini segera tersedia.
          </p>
        ),
      },
      {
        id: "5501df8ea3ce4faa9f73e73042996bf4",
        q: "Aku ingin ada pilihan format seperti tebal, miring, ukuran, warna, dan sorotan.",
        a: (
          <>
            <p>
              Format seperti tebal, miring, dan sorotan sudah tersedia. Di
              editor, kamu akan menemukan toolbar format tepat di atas keyboard.
              Geser toolbar itu ke samping sekali untuk menampilkan pilihan
              format.
            </p>
            <p>
              PenCake memakai{" "}
              <a href="https://id.wikipedia.org/wiki/Markdown">Markdown</a> untuk
              format teks. Saat ini yang didukung adalah tebal, miring, garis
              bawah, coret, sorotan, judul, dan garis horizontal. Warna teks
              belum didukung, tetapi kami sedang mempertimbangkan dengan serius
              untuk menambahkannya nanti.
            </p>
          </>
        ),
      },
      {
        id: "730b8ef869c5446792fa154e9202c97d",
        q: "Andai aku bisa mengubah urutan tulisan dengan bebas.",
        a: (
          <p>
            Kami berencana menambahkan fitur untuk menyusun ulang tulisan
            dengan bebas di masa mendatang. Sementara itu, kamu bisa mengatur
            urutannya sendiri dengan mengubah tanggal tulisanmu (pada tampilan
            kronologis). Cara lain, tambahkan angka seperti 01, 02, dan
            seterusnya di awal setiap judul — saat diurutkan berdasarkan judul,
            tulisanmu akan tampil sesuai urutan yang kamu inginkan.
          </p>
        ),
      },
    ],
  },
];

export default function FaqId() {
  return (
    <>
      <TopNav home="/id/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Bantuan</Kicker>
          <h1>Pertanyaan umum</h1>
          <p className="pc-hero-sub">
            Semua hal seputar privasi, pemakaian sehari-hari, Premium, dan
            sinkronisasi — dijawab oleh orang-orang yang membuat PenCake.
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-faq-contents">
          <nav className="pc-toc" aria-label="Bagian pertanyaan umum">
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                <span className="pc-faq-toc-num">{s.numeral}</span>
                <span className="pc-toc-label">{s.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-toc-hint">{s.items.length} pertanyaan</span>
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
          <h2>Masih punya pertanyaan?</h2>
          <p className="pc-cta-sub">
            Dengan senang hati kami bantu — jangan ragu mengirim email kapan
            saja. 😊
          </p>
          <div className="pc-actions">
            <a className="pc-btn pc-btn-primary" href="mailto:pencake.app@gmail.com">
              Kirim email
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/faq/" lang="id" />

      <GoogleAnalytics />
      <FaqDeepLinks />
    </>
  );
}
