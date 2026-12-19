import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";
import { phrases } from "@/lib/phrases";

// Redesigned Japanese Markdown guide — GuideMarkdownEn/Ko's layout with
// the legacy Japanese copy (content/ja/guide-markdown.json) reworded into
// natural Japanese. The examples follow the Korean guide: two Japanese
// lines per style, the second ("雪の降る夜") showing a marker mid-phrase,
// in place of the legacy page's English sample lines.
// Sections keep their legacy Notion block ids so #deep-links keep working.
// Part IV (ruby) is new copy with no legacy page behind it, so its anchor
// is the readable #ruby — the same id in every language. Its paragraphs
// stay on one JSX line each: a line break would add a space mid-sentence.

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
}

// Ruby as the app draws it: the reading set small above the base text.
// <rp> keeps "漢字(かんじ)" readable where ruby isn't supported.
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

// The app's ruby button, drawn the way the app draws it: a small ア over
// 亜. Decorative: the words beside it name it.
function RubyButton() {
  return (
    <span className="pc-md-rbtn" aria-hidden="true">
      <span className="pc-md-rbtn-rt">ア</span>
      <span className="pc-md-rbtn-rb">亜</span>
    </span>
  );
}

function Demo({ src, out, labels = false }) {
  return (
    <figure className={"pc-md-demo" + (out ? "" : " pc-md-demo-solo")}>
      <div className="pc-md-side pc-md-src">
        {labels && <div className="pc-md-side-label">こう書くと</div>}
        <pre>{src}</pre>
      </div>
      {out && (
        <>
          <div className="pc-md-arrow" aria-hidden="true">
            ‣
          </div>
          <div className="pc-md-side">
            {labels && <div className="pc-md-side-label">こう表示されます</div>}
            <div className="pc-md-render">{out}</div>
          </div>
        </>
      )}
    </figure>
  );
}

const PARTS = [
  {
    id: "169a029ac0a34633bd498abf05fcf3bf",
    numeral: "I",
    title: "テキスト|スタイル",
    sample: "**太字**",
  },
  {
    id: "b022b30c27fb48408c39a22d2fe28586",
    numeral: "II",
    title: "見出し",
    sample: "# 見出し",
  },
  {
    id: "e8d872a65c804927ac70fd426df222a3",
    numeral: "III",
    title: "区切り線",
    sample: "-----",
  },
  {
    id: "ruby",
    numeral: "IV",
    title: "ルビ",
    sample: "｜漢字《かんじ》",
  },
];

function PartHead({ part }) {
  return (
    <header className="pc-part-head" id={part.id}>
      <div className="pc-kicker-rule" />
      <h2>
        <span className="pc-part-num">{part.numeral}</span> · {phrases(part.title)}
      </h2>
    </header>
  );
}

export default function GuideMarkdownJa() {
  return (
    <>
      <TopNav home="/ja/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>ガイド</Kicker>
          <h1>書式を設定する</h1>
          <p className="pc-hero-sub">
            PenCakeは、
            <a href="https://ja.wikipedia.org/wiki/Markdown">
              マークダウン（Markdown）
            </a>
            を使って<wbr />テキストの書式を設定します。マークダウンは、記号を使って
            <wbr />プレーンテキストに<wbr />書式を付けられる言語です。マークダウンを使えば、
            <wbr />すばやく簡単に<wbr />書式を設定できます。
          </p>
          <div className="pc-note pc-md-intro-note">
            <span className="pc-note-emoji" aria-hidden="true">
              💡
            </span>
            <p>
              PenCakeでは、より柔軟で直感的に書式を編集できるよう、一般的なマークダウンの文法を一部アレンジして採用しています。そのため、以下の文法はPenCakeでのみ使用できます。
            </p>
          </div>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-md-contents">
          <nav className="pc-toc" aria-label="ガイドの目次">
            {PARTS.map((p) => (
              <a href={`#${p.id}`} key={p.id}>
                <span className="pc-md-toc-num">{p.numeral}</span>
                <span className="pc-toc-label">{phrases(p.title)}</span>
                <span className="pc-toc-leader" />
                <span className="pc-md-toc-hint">{p.sample}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* ——— I. テキストスタイル ——— */}
        <section className="pc-part" aria-label="テキストスタイル">
          <PartHead part={PARTS[0]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub" id="d203b85829af4824952bc8675d211941">
              太字
            </h3>
            <Demo
              labels
              src={
                <>
                  これは<S>**</S>太字<S>**</S>です。{"\n"}雪の<S>**</S>降る
                  <S>**</S>夜
                </>
              }
              out={
                <>
                  <p>
                    これは<strong>太字</strong>です。
                  </p>
                  <p>
                    雪の<strong>降る</strong>夜
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="fb4d00af68044c16ba9a0a6e46deddf2">
              斜体
            </h3>
            <Demo
              src={
                <>
                  これは<S>//</S>斜体の文字<S>//</S>です。{"\n"}雪の<S>//</S>
                  降る<S>//</S>夜
                </>
              }
              out={
                <>
                  <p>
                    これは<em>斜体の文字</em>です。
                  </p>
                  <p>
                    雪の<em>降る</em>夜
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="94c3e0635c6740a1a91b514248fb151f">
              太字と斜体
            </h3>
            <Demo
              src={
                <>
                  これは<S>{"//**"}</S>太字で斜体<S>{"**//"}</S>の文字です。
                  {"\n"}このテキストは<S>{"**//"}</S>とても重要です
                  <S>{"**//"}</S>。{"\n"}雪の<S>{"**//"}</S>降る<S>{"//**"}</S>
                  夜
                </>
              }
              out={
                <>
                  <p>
                    これは
                    <strong>
                      <em>太字で斜体</em>
                    </strong>
                    の文字です。
                  </p>
                  <p>
                    このテキストは
                    <strong>
                      <em>とても重要です</em>
                    </strong>
                    。
                  </p>
                  <p>
                    雪の
                    <strong>
                      <em>降る</em>
                    </strong>
                    夜
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="f4dd6460c7f44155a47e9eeea681a4c6">
              下線
            </h3>
            <Demo
              src={
                <>
                  これは<S>__</S>下線付きの文字<S>__</S>です。{"\n"}雪の
                  <S>__</S>降る<S>__</S>夜
                </>
              }
              out={
                <>
                  <p>
                    これは<u>下線付きの文字</u>です。
                  </p>
                  <p>
                    雪の<u>降る</u>夜
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="d73c48143ba747679f447b74711140d4">
              取り消し線
            </h3>
            <Demo
              src={
                <>
                  <S>~~</S>地球は平らだ。<S>~~</S>
                  地球が丸いことは、誰もが知っている。{"\n"}雪の<S>~~</S>降る
                  <S>~~</S>夜
                </>
              }
              out={
                <>
                  <p>
                    <s>地球は平らだ。</s>地球が丸いことは、誰もが知っている。
                  </p>
                  <p>
                    雪の<s>降る</s>夜
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="d2dd562d6b5445db989290adbbef8e06">
              ハイライト
            </h3>
            <Demo
              src={
                <>
                  これは<S>==</S>ハイライトで強調した文字<S>==</S>です。{"\n"}
                  <S>==</S>地球が丸いこと<S>==</S>は、誰もが知っている。{"\n"}
                  雪の<S>==</S>降る<S>==</S>夜
                </>
              }
              out={
                <>
                  <p>
                    これは<mark>ハイライトで強調した文字</mark>です。
                  </p>
                  <p>
                    <mark>地球が丸いこと</mark>は、誰もが知っている。
                  </p>
                  <p>
                    雪の<mark>降る</mark>夜
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="2b1230257cd74f2289f7301026a05463">
              スタイルの組み合わせ
            </h3>
            <Demo
              src={
                <>
                  このように<S>{"==//**__~~"}</S>組み合わせること
                  <S>{"__~~**//=="}</S>もできます。{"\n"}
                  <S>{"**==__"}</S>記号の順番<S>{"==**__"}</S>
                  は関係ありません。{"\n"}
                  <S>==</S>異なる書式を<S>__</S>交差させる<S>==</S>こともできます。
                  <S>__</S>
                </>
              }
              out={
                <>
                  <p>
                    このように
                    <strong>
                      <em>
                        <u>
                          <s>
                            <mark>組み合わせること</mark>
                          </s>
                        </u>
                      </em>
                    </strong>
                    もできます。
                  </p>
                  <p>
                    <strong>
                      <u>
                        <mark>記号の順番</mark>
                      </u>
                    </strong>
                    は関係ありません。
                  </p>
                  <p>
                    <mark>
                      異なる書式を<u>交差させる</u>
                    </mark>
                    <u>こともできます。</u>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="969499be178c4dc995055719db4d3819">
              ❌ 間違った使い方
            </h3>
            <p className="pc-md-p">
              テキストスタイルでは、記号の内側のすぐ隣にスペースを入れないでください。
            </p>
            <Demo
              src={
                <>
                  これは<S>**</S> 太字<S>**</S>です。 ❌{"\n"}これは<S>//</S>
                  斜体 <S>//</S>です。 ❌{"\n"}とても<S>{"//**"}</S> 重要な{" "}
                  <S>{"**//"}</S>テキスト ❌
                </>
              }
            />
          </div>
        </section>

        {/* ——— II. 見出し ——— */}
        <section className="pc-part" aria-label="見出し">
          <PartHead part={PARTS[1]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={
                <>
                  <S>#</S> レベル1の見出し{"\n"}
                  <S>##</S> レベル2の見出し{"\n"}
                  <S>###</S> レベル3の見出し
                </>
              }
              out={
                <>
                  <div className="pc-md-hl1">レベル1の見出し</div>
                  <div className="pc-md-hl2">レベル2の見出し</div>
                  <div className="pc-md-hl3">レベル3の見出し</div>
                </>
              }
            />
          </div>
        </section>

        {/* ——— III. 区切り線 ——— */}
        <section className="pc-part" aria-label="区切り線">
          <PartHead part={PARTS[2]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={<S>-----</S>}
              out={<hr className="pc-md-hr" />}
            />
          </div>
        </section>

        {/* ——— IV. ルビ ——— */}
        <section className="pc-part" aria-label="ルビ">
          <PartHead part={PARTS[3]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub">ルビを振る</h3>
            <p className="pc-md-p">
              文字の上に、読みがなや意味を小さな文字で添えることができます。この小さな文字をルビと呼びます。ルビを振る文字の前に縦棒<b className="pc-md-sym">｜</b>を書き、そのすぐ後ろの<b className="pc-md-sym">《 》</b>の中にルビを書きます。
            </p>
            <Demo
              labels
              src={
                <>
                  <RS base="薔薇" ruby="ばら" />の花が咲いた。{"\n"}
                  <RS base="故郷" ruby="ふるさと" />に帰る。{"\n"}
                  <RS base="New York" ruby="ニューヨーク" />の冬
                </>
              }
              out={
                <>
                  <p>
                    <R base="薔薇" ruby="ばら" />の花が咲いた。
                  </p>
                  <p>
                    <R base="故郷" ruby="ふるさと" />に帰る。
                  </p>
                  <p>
                    <R base="New York" ruby="ニューヨーク" />の冬
                  </p>
                </>
              }
            />
            <p className="pc-md-p pc-md-p-after">
              縦棒は、全角の<b className="pc-md-sym">｜</b>と半角の<b className="pc-md-sym">|</b>のどちらでも使えます。
            </p>

            <h3 className="pc-md-sub">ツールバーで入力する</h3>
            <p className="pc-md-p">
              ツールバーの<span className="pc-md-nobr">B・I・U</span>が並ぶ列で、右端の<b className="pc-md-sym">⋯</b>ボタンをタップすると、ルビ<span className="pc-md-nobr">ボタン<RubyButton />が</span>表示されます。文字を選択してルビボタンをタップすると、選択した文字が<span className="pc-md-sample">｜漢字《》</span>に変わり、カーソルが<b className="pc-md-sym">《 》</b>の中に移動します。あとはルビを入力するだけです。
            </p>
            <p className="pc-md-p">
              文字を選択せずにルビボタンをタップすると、<span className="pc-md-sample">｜《》</span>が入力され、カーソルが<b className="pc-md-sym">｜</b>のすぐ後ろに置かれます。
            </p>

            <h3 className="pc-md-sub">書式と組み合わせる</h3>
            <p className="pc-md-p">
              ルビに書式を付けるには、ルビの記法全体を書式記号で囲みます。ルビの記法の中に書いた書式記号は書式にならず、そのまま文字として表示されます。
            </p>
            <Demo
              src={
                <>
                  <S>**</S>
                  <RS base="薔薇" ruby="ばら" />
                  <S>**</S>の花が咲いた。{"\n"}
                  <S>==</S>
                  <RS base="故郷" ruby="ふるさと" />
                  <S>==</S>に帰る。
                </>
              }
              out={
                <>
                  <p>
                    <strong>
                      <R base="薔薇" ruby="ばら" />
                    </strong>
                    の花が咲いた。
                  </p>
                  <p>
                    <mark>
                      <R base="故郷" ruby="ふるさと" />
                    </mark>
                    に帰る。
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub">❌ 間違った使い方</h3>
            <p className="pc-md-p">
              縦棒を省略したり、<b className="pc-md-sym">｜</b>の直後や<b className="pc-md-sym">《</b>の直前にスペースを入れたりすると、ルビとして表示されません。ルビの記法は1行で書き、ルビを振る文字は20文字まで、ルビは50文字までにしてください。ルビを振る文字が漢字だけの場合も、縦棒は省略できません。
            </p>
            <Demo
              src={
                <>
                  薔薇<S>《</S>ばら<S>》</S> ❌{"\n"}
                  <S>｜</S> 薔薇<S>《</S>ばら<S>》</S> ❌{"\n"}
                  <S>｜</S>薔薇 <S>《</S>ばら<S>》</S> ❌
                </>
              }
            />

            <div className="pc-note pc-md-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <div>
                <p>
                  ルビを表示したくない場合は、<code>メインメニュー</code> &gt; <code>アプリの設定</code> &gt; <code>詳細設定</code>で<code>ルビ表示</code>をオフにできます。オフにすると、記号がそのまま表示されます。
                </p>
                <p>
                  ルビのある記事は、行間を「狭め」に設定していても、閲覧モードでは「広め」で表示されます。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="pc-cta">
          <h2>書式について、<wbr />ご不明な点は<wbr />ありますか？</h2>
          <p className="pc-cta-sub">
            どんなことでも、<wbr />お気軽にお問い合わせください。🙂
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              メールを送る
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>

        {/* ——— Colophon ——— */}
        <section className="pc-md-colophon">
          <p className="pc-finenote">
            This document was created by referring to{" "}
            <a href="http://markdownguide.org/">markdownguide.org</a>.
          </p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/guide/markdown/" lang="ja" />

      <GoogleAnalytics />
    </>
  );
}
