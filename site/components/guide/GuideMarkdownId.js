import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Indonesian Markdown guide — GuideMarkdownEn/Ko's layout with
// the legacy Indonesian copy (content/id/guide-markdown.json) reworded into
// natural Indonesian (the app's warm "kamu", pronoun dropped in
// imperatives); the intro is the app's own Indonesian Markdown help text,
// and the h1 keeps the legacy title "Format Teks". The examples follow the
// Korean guide: two Indonesian lines per style, the second ("Mata**hari**")
// showing that a marker works flush against letters, inside a word — like
// EN "Love**and**peace" and KO "눈이**내리는**밤" — in place of the legacy
// page's "Cinta**dan**damai". The desktop app has no Indonesian UI, so
// style names follow the legacy Indonesian guide (Tebal, Miring, Garis
// bawah, Judul, Garis horizontal, Sorotan), with its "Coretan" shortened
// to "Coret". The legacy Indonesian colophon was already in
// Indonesian, so it stays Indonesian here.
// Sections keep their legacy Notion block ids so #deep-links keep working
// (the legacy Indonesian page reused the English page's block ids).
// Part IV (ruby) is new copy with no legacy page behind it, so its anchor
// is the readable #ruby — the same id in every language. Its UI names
// follow the app's own strings.

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
}

// Ruby as the app draws it: the reading set small above the base text.
// <rp> keeps "漢字(kanji)" readable where ruby isn't supported.
function R({ base, ruby }) {
  return (
    <ruby>
      {base}
      <rp>(</rp>
      <rt>{ruby}</rt>
      <rp>)</rp>
    </ruby>
  );
}

// Ruby markup on the source side: ｜base《reading》 with the marks in teal.
function RS({ base, ruby, bar = "｜" }) {
  return (
    <>
      <S>{bar}</S>
      {base}
      <S>《</S>
      {ruby}
      <S>》</S>
    </>
  );
}

// The app's ruby button, drawn the way the app draws it: a small "abc"
// over an "A" set a little wide. Decorative: the words beside it name it.
function RubyButton() {
  return (
    <span className="pc-md-rbtn" aria-hidden="true">
      <span className="pc-md-rbtn-rt">abc</span>
      <span className="pc-md-rbtn-rb pc-md-rbtn-wide">A</span>
    </span>
  );
}

function Demo({ src, out, labels = false }) {
  return (
    <figure className={"pc-md-demo" + (out ? "" : " pc-md-demo-solo")}>
      <div className="pc-md-side pc-md-src">
        {labels && <div className="pc-md-side-label">Yang kamu tulis</div>}
        <pre>{src}</pre>
      </div>
      {out && (
        <>
          <div className="pc-md-arrow" aria-hidden="true">
            ‣
          </div>
          <div className="pc-md-side">
            {labels && <div className="pc-md-side-label">Hasilnya</div>}
            <div className="pc-md-render">{out}</div>
          </div>
        </>
      )}
    </figure>
  );
}

const PARTS = [
  {
    id: "b71d763f31cb430a908375fe2c7b30ae",
    numeral: "I",
    title: "Gaya teks",
    sample: "**tebal**",
  },
  {
    id: "1b0d24c7fe094c37a95c091e39e2fca9",
    numeral: "II",
    title: "Judul",
    sample: "# judul",
  },
  {
    id: "ef61f626ca984880bcd3b2ce64faf36e",
    numeral: "III",
    title: "Garis horizontal",
    sample: "-----",
  },
  {
    id: "ruby",
    numeral: "IV",
    title: "Rubi",
    sample: "｜漢字《kanji》",
  },
];

function PartHead({ part }) {
  return (
    <header className="pc-part-head" id={part.id}>
      <div className="pc-kicker-rule" />
      <h2>
        <span className="pc-part-num">{part.numeral}</span> · {part.title}
      </h2>
    </header>
  );
}

export default function GuideMarkdownId() {
  return (
    <>
      <TopNav home="/id/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Panduan</Kicker>
          <h1>Format Teks</h1>
          <p className="pc-hero-sub">
            PenCake menggunakan{" "}
            <a href="https://id.wikipedia.org/wiki/Markdown">Markdown</a> untuk
            memformat teks. Markdown adalah bahasa yang memungkinkan kamu
            menambahkan elemen format ke teks biasa menggunakan simbol.
            Markdown membuat pemformatan jadi cepat dan mudah.
          </p>
          <div className="pc-note pc-md-intro-note">
            <span className="pc-note-emoji" aria-hidden="true">
              💡
            </span>
            <p>
              Agar pemformatan lebih fleksibel dan intuitif, PenCake mengubah
              sebagian sintaks Markdown yang umum digunakan. Karena itu, sintaks
              Markdown di bawah ini hanya kompatibel dengan PenCake.
            </p>
          </div>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-md-contents">
          <nav className="pc-toc" aria-label="Bagian panduan">
            {PARTS.map((p) => (
              <a href={`#${p.id}`} key={p.id}>
                <span className="pc-md-toc-num">{p.numeral}</span>
                <span className="pc-toc-label">{p.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-md-toc-hint">{p.sample}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* ——— I. Gaya teks ——— */}
        <section className="pc-part" aria-label="Gaya teks">
          <PartHead part={PARTS[0]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub" id="c7227a6a968045dfadc655d00d9093f7">
              Tebal
            </h3>
            <Demo
              labels
              src={
                <>
                  Ini <S>**</S>teks tebal<S>**</S>.{"\n"}Mata<S>**</S>hari<S>**</S>
                </>
              }
              out={
                <>
                  <p>
                    Ini <strong>teks tebal</strong>.
                  </p>
                  <p>
                    Mata<strong>hari</strong>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="de785d88d0de48ce952a89b1453ffb6a">
              Miring
            </h3>
            <Demo
              src={
                <>
                  Ini <S>//</S>teks miring<S>//</S>.{"\n"}Mata<S>//</S>hari<S>//</S>
                </>
              }
              out={
                <>
                  <p>
                    Ini <em>teks miring</em>.
                  </p>
                  <p>
                    Mata<em>hari</em>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="edbf53a69698477689d6864edcf850b6">
              Tebal dan miring
            </h3>
            <Demo
              src={
                <>
                  Ini <S>{"//**"}</S>teks tebal dan miring<S>{"**//"}</S>.{"\n"}Teks ini <S>{"**//"}</S>sangat penting<S>{"**//"}</S>.{"\n"}Mata<S>{"**//"}</S>hari<S>{"//**"}</S>
                </>
              }
              out={
                <>
                  <p>
                    Ini{" "}
                    <strong>
                      <em>teks tebal dan miring</em>
                    </strong>
                    .
                  </p>
                  <p>
                    Teks ini{" "}
                    <strong>
                      <em>sangat penting</em>
                    </strong>
                    .
                  </p>
                  <p>
                    Mata
                    <strong>
                      <em>hari</em>
                    </strong>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="8c568d178c7b4c279264045201167c61">
              Garis bawah
            </h3>
            <Demo
              src={
                <>
                  Ini <S>__</S>teks bergaris bawah<S>__</S>.{"\n"}Mata<S>__</S>hari<S>__</S>
                </>
              }
              out={
                <>
                  <p>
                    Ini <u>teks bergaris bawah</u>.
                  </p>
                  <p>
                    Mata<u>hari</u>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="566e818000c44a3584c2097f257dda1a">
              Coret
            </h3>
            <Demo
              src={
                <>
                  <S>~~</S>Bumi itu datar.<S>~~</S> Kini kita tahu bahwa Bumi itu bulat.{"\n"}Mata<S>~~</S>hari<S>~~</S>
                </>
              }
              out={
                <>
                  <p>
                    <s>Bumi itu datar.</s> Kini kita tahu bahwa Bumi itu bulat.
                  </p>
                  <p>
                    Mata<s>hari</s>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="92fd37daf5854f8989e739769d36449e">
              Sorotan
            </h3>
            <Demo
              src={
                <>
                  Ini <S>==</S>teks yang disorot<S>==</S>.{"\n"}Kini kita tahu bahwa <S>==</S>Bumi itu bulat<S>==</S>.{"\n"}Mata<S>==</S>hari<S>==</S>
                </>
              }
              out={
                <>
                  <p>
                    Ini <mark>teks yang disorot</mark>.
                  </p>
                  <p>
                    Kini kita tahu bahwa <mark>Bumi itu bulat</mark>.
                  </p>
                  <p>
                    Mata<mark>hari</mark>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="b8b7d0b14baa45909f019de6222c1171">
              Kombinasi gaya
            </h3>
            <Demo
              src={
                <>
                  Cara ini <S>{"==//**__~~"}</S>juga bisa<S>{"__~~**//=="}</S>.{"\n"}<S>{"**==__"}</S>Urutan simbol<S>{"==**__"}</S> tidak berpengaruh.{"\n"}<S>==</S>Gaya yang berbeda <S>__</S>bisa saling<S>==</S> tumpang tindih<S>__</S>.
                </>
              }
              out={
                <>
                  <p>
                    Cara ini{" "}
                    <strong>
                      <em>
                        <u>
                          <s>
                            <mark>juga bisa</mark>
                          </s>
                        </u>
                      </em>
                    </strong>
                    .
                  </p>
                  <p>
                    <strong>
                      <u>
                        <mark>Urutan simbol</mark>
                      </u>
                    </strong>{" "}
                    tidak berpengaruh.
                  </p>
                  <p>
                    <mark>
                      Gaya yang berbeda <u>bisa saling</u>
                    </mark>
                    <u> tumpang tindih</u>.
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="51bed89c86af4fafba26ea0aed0eb022">
              ❌ Jangan lakukan ini
            </h3>
            <p className="pc-md-p">
              Dalam gaya teks, tidak boleh ada spasi di antara simbol dan teks
              yang diapitnya.
            </p>
            <Demo
              src={
                <>
                  Ini <S>**</S> teks tebal<S>**</S>. ❌{"\n"}Ini <S>//</S>teks miring <S>//</S>. ❌{"\n"}Teks yang <S>{"//**"}</S> sangat <S>{"**//"}</S> penting ❌
                </>
              }
            />
          </div>
        </section>

        {/* ——— II. Judul ——— */}
        <section className="pc-part" aria-label="Judul">
          <PartHead part={PARTS[1]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={
                <>
                  <S>#</S> Judul tingkat 1{"\n"}
                  <S>##</S> Judul tingkat 2{"\n"}
                  <S>###</S> Judul tingkat 3
                </>
              }
              out={
                <>
                  <div className="pc-md-hl1">Judul tingkat 1</div>
                  <div className="pc-md-hl2">Judul tingkat 2</div>
                  <div className="pc-md-hl3">Judul tingkat 3</div>
                </>
              }
            />
          </div>
        </section>

        {/* ——— III. Garis horizontal ——— */}
        <section className="pc-part" aria-label="Garis horizontal">
          <PartHead part={PARTS[2]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={<S>-----</S>}
              out={<hr className="pc-md-hr" />}
            />
          </div>
        </section>

        {/* ——— IV. Rubi ——— */}
        <section className="pc-part" aria-label="Rubi">
          <PartHead part={PARTS[3]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub">Menambahkan rubi</h3>
            <p className="pc-md-p">
              Kamu bisa menambahkan cara baca atau arti singkat sebagai teks
              kecil di atas sebuah kata. Teks kecil ini disebut rubi. Ketik
              garis vertikal <b className="pc-md-sym">｜</b> diikuti teks yang
              ingin kamu beri rubi, lalu tepat setelahnya, di dalam{" "}
              <b className="pc-md-sym">《 》</b>, tulis teks yang akan tampil di
              atasnya.
            </p>
            <Demo
              labels
              src={
                <>
                  Aku sedang belajar <RS base="漢字" ruby="kanji" />.{"\n"}Tiga
                  hari di <RS base="東京" ruby="Tokyo" />
                  {"\n"}Dia menghunus <RS base="pedang suci" ruby="Excalibur" />
                  .
                </>
              }
              out={
                <>
                  <p>
                    Aku sedang belajar <R base="漢字" ruby="kanji" />.
                  </p>
                  <p>
                    Tiga hari di <R base="東京" ruby="Tokyo" />
                  </p>
                  <p>
                    Dia menghunus <R base="pedang suci" ruby="Excalibur" />.
                  </p>
                </>
              }
            />
            <p className="pc-md-caption">
              Rubi banyak dipakai dalam teks bahasa Jepang, jadi di sini 漢字
              diberi cara baca Jepangnya. Dalam bahasa Mandarin dibaca hànzì,
              dan dalam bahasa Korea, hanja.
            </p>
            <p className="pc-md-p pc-md-p-after">
              Garis vertikalnya boleh lebar penuh{" "}
              <b className="pc-md-sym">｜</b> atau setengah lebar{" "}
              <b className="pc-md-sym">|</b>.
            </p>

            <h3 className="pc-md-sub">Lewat toolbar</h3>
            <p className="pc-md-p">
              Di baris toolbar yang berisi B, I, dan U, ketuk tombol{" "}
              <b className="pc-md-sym">⋯</b> di ujung kanan untuk memunculkan
              tombol{" "}
              <span className="pc-md-nobr">
                rubi
                <RubyButton />.
              </span>{" "}
              Pilih teks, lalu ketuk tombol rubi: teks yang dipilih berubah
              menjadi <span className="pc-md-sample">｜漢字《》</span> dan
              kursor berpindah ke dalam <b className="pc-md-sym">《 》</b>.
              Tinggal ketik teks yang akan tampil di atasnya.
            </p>
            <p className="pc-md-p">
              Jika kamu mengetuk tombol rubi tanpa memilih teks,{" "}
              <span className="pc-md-sample">｜《》</span> akan disisipkan dan
              kursor berada tepat setelah&nbsp;<b className="pc-md-sym">｜</b>.
            </p>

            <h3 className="pc-md-sub">Menggabungkan rubi dengan format</h3>
            <p className="pc-md-p">
              Untuk memformat rubi, apit seluruh notasi rubi dengan simbol
              format. Simbol format yang ditulis di dalamnya tidak diterapkan
              dan tampil sebagai karakter biasa.
            </p>
            <Demo
              src={
                <>
                  Aku sedang belajar <S>**</S>
                  <RS base="漢字" ruby="kanji" />
                  <S>**</S>.{"\n"}Tiga hari di <S>==</S>
                  <RS base="東京" ruby="Tokyo" />
                  <S>==</S>
                </>
              }
              out={
                <>
                  <p>
                    Aku sedang belajar{" "}
                    <strong>
                      <R base="漢字" ruby="kanji" />
                    </strong>
                    .
                  </p>
                  <p>
                    Tiga hari di{" "}
                    <mark>
                      <R base="東京" ruby="Tokyo" />
                    </mark>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub">❌ Jangan lakukan ini</h3>
            <p className="pc-md-p">
              Rubi tidak akan tampil jika garis vertikalnya tidak ditulis, atau
              jika ada spasi tepat setelah <b className="pc-md-sym">｜</b> atau
              tepat sebelum <b className="pc-md-sym">《</b>. Notasi rubi harus
              ditulis dalam satu baris: teks yang diberi rubi maksimal 20
              karakter, dan rubinya maksimal 50 karakter.
            </p>
            <Demo
              src={
                <>
                  漢字<S>《</S>kanji<S>》</S> ❌{"\n"}
                  <S>｜</S> 漢字<S>《</S>kanji<S>》</S> ❌{"\n"}
                  <S>｜</S>漢字 <S>《</S>kanji<S>》</S> ❌
                </>
              }
            />

            <div className="pc-note pc-md-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <div>
                <p>
                  Jika tidak ingin menampilkan rubi, matikan{" "}
                  <code>Teks Rubi</code> di <code>Menu utama</code> &gt;{" "}
                  <code>Pengaturan</code> &gt; <code>Preferensi</code>.
                  Simbolnya akan tampil persis seperti yang kamu ketik.
                </p>
                <p>
                  Tulisan yang berisi rubi memakai spasi baris “Renggang” dalam
                  mode baca, meskipun kamu memilih “Rapat”.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="pc-cta">
          <h2>Ada pertanyaan tentang format teks?</h2>
          <p className="pc-cta-sub">
            Jika ada pertanyaan, jangan ragu untuk menghubungi kami. 🙂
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

        {/* ——— Colophon ——— */}
        <section className="pc-md-colophon">
          <p className="pc-finenote">
            Dokumen ini dibuat dengan merujuk pada{" "}
            <a href="http://markdownguide.org/">markdownguide.org</a>.
          </p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/guide/markdown/" lang="id" />

      <GoogleAnalytics />
    </>
  );
}
