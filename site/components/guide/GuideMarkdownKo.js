import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Korean Markdown guide — GuideMarkdownEn's layout with the
// legacy Korean copy and examples verbatim (content/ko/guide-markdown.json).
// Sections keep their legacy Notion block ids so #deep-links keep working.
// Part IV (ruby) is new copy with no legacy page behind it, so its anchor
// is the readable #ruby — other languages should use the same id.

// Markdown marker, picked out in teal on the source side.
function S({ children }) {
  return <b className="pc-md-sym">{children}</b>;
}

// Ruby as the app draws it: the reading set small above the base text.
// <rp> keeps "漢字(한자)" readable where ruby isn't supported.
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
        {labels && <div className="pc-md-side-label">이렇게 쓰면</div>}
        <pre>{src}</pre>
      </div>
      {out && (
        <>
          <div className="pc-md-arrow" aria-hidden="true">
            ‣
          </div>
          <div className="pc-md-side">
            {labels && <div className="pc-md-side-label">이렇게 보여요</div>}
            <div className="pc-md-render">{out}</div>
          </div>
        </>
      )}
    </figure>
  );
}

const PARTS = [
  {
    id: "eec48307ed714e078f22348637195b19",
    numeral: "I",
    title: "텍스트 스타일",
    sample: "**굵게**",
  },
  {
    id: "b32f769779df495f811de3f81e949d65",
    numeral: "II",
    title: "제목",
    sample: "# 제목",
  },
  {
    id: "06367406a56c4c15b0d9ee340cb226db",
    numeral: "III",
    title: "구분선",
    sample: "-----",
  },
  {
    id: "ruby",
    numeral: "IV",
    title: "루비",
    sample: "｜漢字《한자》",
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

export default function GuideMarkdownKo() {
  return (
    <>
      <TopNav home="/ko/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>가이드</Kicker>
          <h1>서식 지정하기</h1>
          <p className="pc-hero-sub">
            PenCake는{" "}
            <a href="https://ko.wikipedia.org/wiki/%EB%A7%88%ED%81%AC%EB%8B%A4%EC%9A%B4">
              마크다운(Markdown)
            </a>
            을 사용하여 텍스트 서식을 지정합니다. 마크다운은 기호를 사용하여
            일반 텍스트에 서식을 지정할 수 있는 언어입니다. 마크다운을
            사용하면 빠르고 쉽게 서식을 지정할 수 있습니다.
          </p>
          <div className="pc-note pc-md-intro-note">
            <span className="pc-note-emoji" aria-hidden="true">
              💡
            </span>
            <p>
              PenCake에서는 보다 유연하고 직관적인 서식 편집을 위해 일반적으로
              사용되는 마크다운 문법을 일부 변형하여 적용하였습니다. 따라서
              아래의 마크다운 문법은 PenCake에서만 호환됩니다.
            </p>
          </div>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-md-contents">
          <nav className="pc-toc" aria-label="가이드 목차">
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

        {/* ——— I. 텍스트 스타일 ——— */}
        <section className="pc-part" aria-label="텍스트 스타일">
          <PartHead part={PARTS[0]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub" id="92aa4a2a058747d7bfd10f44e864a5b5">
              굵게
            </h3>
            <Demo
              labels
              src={
                <>
                  이것은 <S>**</S>굵은 글씨<S>**</S> 입니다.{"\n"}눈이<S>**</S>
                  내리는<S>**</S>밤
                </>
              }
              out={
                <>
                  <p>
                    이것은 <strong>굵은 글씨</strong> 입니다.
                  </p>
                  <p>
                    눈이<strong>내리는</strong>밤
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="bf87bd9bf91744b08ba062087d4e45fd">
              기울임
            </h3>
            <Demo
              src={
                <>
                  이것은 <S>//</S>기울임 글씨<S>//</S> 입니다.{"\n"}눈이
                  <S>//</S>내리는<S>//</S>밤
                </>
              }
              out={
                <>
                  <p>
                    이것은 <em>기울임 글씨</em> 입니다.
                  </p>
                  <p>
                    눈이<em>내리는</em>밤
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="c67922661bc24e6784783c5cb4e66f54">
              굵게와 기울임
            </h3>
            <Demo
              src={
                <>
                  이것은 <S>{"//**"}</S>굵고 기울어진<S>{"**//"}</S> 글씨입니다.
                  {"\n"}이 텍스트는 <S>{"**//"}</S>매우 중요합니다
                  <S>{"**//"}</S>.{"\n"}눈이<S>{"**//"}</S>내리는<S>{"//**"}</S>
                  밤
                </>
              }
              out={
                <>
                  <p>
                    이것은{" "}
                    <strong>
                      <em>굵고 기울어진</em>
                    </strong>{" "}
                    글씨입니다.
                  </p>
                  <p>
                    이 텍스트는{" "}
                    <strong>
                      <em>매우 중요합니다</em>
                    </strong>
                    .
                  </p>
                  <p>
                    눈이
                    <strong>
                      <em>내리는</em>
                    </strong>
                    밤
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="7d1a96369dee40af81c7a21c8b0476dd">
              밑줄
            </h3>
            <Demo
              src={
                <>
                  이것은 <S>__</S>밑줄이 그어진 글씨<S>__</S> 입니다.{"\n"}눈이
                  <S>__</S>내리는<S>__</S>밤
                </>
              }
              out={
                <>
                  <p>
                    이것은 <u>밑줄이 그어진 글씨</u> 입니다.
                  </p>
                  <p>
                    눈이<u>내리는</u>밤
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="0714f69ce7654bf2b468294fc93a7057">
              취소선
            </h3>
            <Demo
              src={
                <>
                  <S>~~</S>지구는 평평하다.<S>~~</S> 지구가 둥글다는 사실은
                  모두 알고 있다.{"\n"}눈이<S>~~</S>내리는<S>~~</S>밤
                </>
              }
              out={
                <>
                  <p>
                    <s>지구는 평평하다.</s> 지구가 둥글다는 사실은 모두 알고
                    있다.
                  </p>
                  <p>
                    눈이<s>내리는</s>밤
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="2e3e5e25984346e5acb85d19e497e9d3">
              형광펜
            </h3>
            <Demo
              src={
                <>
                  이것은 <S>==</S>형광펜으로 강조한 글씨<S>==</S> 입니다.{"\n"}
                  <S>==</S>지구가 둥글다는 사실<S>==</S>은 모두 알고 있다.
                  {"\n"}눈이<S>==</S>내리는<S>==</S>밤
                </>
              }
              out={
                <>
                  <p>
                    이것은 <mark>형광펜으로 강조한 글씨</mark> 입니다.
                  </p>
                  <p>
                    <mark>지구가 둥글다는 사실</mark>은 모두 알고 있다.
                  </p>
                  <p>
                    눈이<mark>내리는</mark>밤
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="cf1a090d655f4a27b3bec6cc2fe4a4ca">
              스타일 조합
            </h3>
            <Demo
              src={
                <>
                  이렇게 <S>{"==//**__~~"}</S>사용하는 것도<S>{"__~~**//=="}</S>{" "}
                  가능합니다.{"\n"}
                  <S>{"**==__"}</S>기호 순서<S>{"==**__"}</S>는 중요하지
                  않습니다.{"\n"}
                  <S>==</S>다른 서식끼리 <S>__</S>교차 지정<S>==</S> 가능합니다.
                  <S>__</S>
                </>
              }
              out={
                <>
                  <p>
                    이렇게{" "}
                    <strong>
                      <em>
                        <u>
                          <s>
                            <mark>사용하는 것도</mark>
                          </s>
                        </u>
                      </em>
                    </strong>{" "}
                    가능합니다.
                  </p>
                  <p>
                    <strong>
                      <u>
                        <mark>기호 순서</mark>
                      </u>
                    </strong>
                    는 중요하지 않습니다.
                  </p>
                  <p>
                    <mark>
                      다른 서식끼리 <u>교차 지정</u>
                    </mark>
                    <u> 가능합니다.</u>
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub" id="a5969ff8eeff4a6db192750b7b98dc0c">
              ❌ 잘못된 사용 예
            </h3>
            <p className="pc-md-p">
              텍스트 스타일은 기호 안쪽 바로 옆에 공백이 있으면 안됩니다.
            </p>
            <Demo
              src={
                <>
                  이것은 <S>**</S> 볼드체<S>**</S>입니다. ❌{"\n"}이것은{" "}
                  <S>//</S>이탤릭체 <S>//</S>입니다. ❌{"\n"}매우{" "}
                  <S>{"//**"}</S> 중요한 <S>{"**//"}</S> 텍스트 ❌
                </>
              }
            />
          </div>
        </section>

        {/* ——— II. 제목 ——— */}
        <section className="pc-part" aria-label="제목">
          <PartHead part={PARTS[1]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={
                <>
                  <S>#</S> 제목 레벨 1{"\n"}
                  <S>##</S> 제목 레벨 2{"\n"}
                  <S>###</S> 제목 레벨 3
                </>
              }
              out={
                <>
                  <div className="pc-md-hl1">제목 레벨 1</div>
                  <div className="pc-md-hl2">제목 레벨 2</div>
                  <div className="pc-md-hl3">제목 레벨 3</div>
                </>
              }
            />
          </div>
        </section>

        {/* ——— III. 구분선 ——— */}
        <section className="pc-part" aria-label="구분선">
          <PartHead part={PARTS[2]} />
          <div className="pc-md-list">
            <Demo
              labels
              src={<S>-----</S>}
              out={<hr className="pc-md-hr" />}
            />
          </div>
        </section>

        {/* ——— IV. 루비 ——— */}
        <section className="pc-part" aria-label="루비">
          <PartHead part={PARTS[3]} />
          <div className="pc-md-list">
            <h3 className="pc-md-sub">루비 달기</h3>
            <p className="pc-md-p">
              글자 위에 읽는 법이나 뜻을 작은 글씨로 덧붙일 수 있습니다. 이
              작은 글씨를 루비라고 합니다. 세로 막대{" "}
              <b className="pc-md-sym">｜</b> 뒤에 루비를 달 글자를 쓰고, 바로
              이어서 <b className="pc-md-sym">《 》</b> 안에 위에 표시할
              글씨를 씁니다.
            </p>
            <Demo
              labels
              src={
                <>
                  <RS base="漢字" ruby="한자" />를 공부합니다.{"\n"}
                  <RS base="東京" ruby="とうきょう" />에서 보낸 사흘{"\n"}
                  <RS base="New York" ruby="뉴욕" />의 겨울
                </>
              }
              out={
                <>
                  <p>
                    <R base="漢字" ruby="한자" />를 공부합니다.
                  </p>
                  <p>
                    <R base="東京" ruby="とうきょう" />에서 보낸 사흘
                  </p>
                  <p>
                    <R base="New York" ruby="뉴욕" />의 겨울
                  </p>
                </>
              }
            />
            <p className="pc-md-p pc-md-p-after">
              세로 막대는 전각{" "}
              <span className="pc-md-nobr">
                <b className="pc-md-sym">｜</b>와
              </span>{" "}
              반각{" "}
              <b className="pc-md-sym">|</b> 모두 쓸 수 있습니다.
            </p>

            <h3 className="pc-md-sub">툴바로 입력하기</h3>
            <p className="pc-md-p">
              툴바의 <span className="pc-md-nobr">B·I·U</span> 버튼 줄에서 맨
              오른쪽 <b className="pc-md-sym">⋯</b> 버튼을 누르면 루비{" "}
              <span className="pc-md-nobr">
                버튼
                <RubyButton />이
              </span>{" "}
              나타납니다. 글자를 선택하고 루비 버튼을
              누르면 선택한 글자가{" "}
              <span className="pc-md-nobr">
                <span className="pc-md-sample">｜漢字《》</span>처럼
              </span>{" "}
              바뀌고 커서가 <b className="pc-md-sym">《 》</b> 안으로
              이동합니다. 위에 표시할 글씨만 입력하면 됩니다.
            </p>
            <p className="pc-md-p">
              글자를 선택하지 않고 루비 버튼을 누르면{" "}
              <span className="pc-md-nobr">
                <span className="pc-md-sample">｜《》</span>가
              </span>{" "}
              입력되고, 커서가{" "}
              <b className="pc-md-sym">｜</b> 바로 뒤에 놓입니다.
            </p>

            <h3 className="pc-md-sub">서식과 함께 쓰기</h3>
            <p className="pc-md-p">
              루비에 서식을 적용하려면 서식 기호로 루비 표기 전체를 감싸세요.
              루비 표기 안에 쓴 서식 기호는 서식이 되지 않고 글자 그대로
              보입니다.
            </p>
            <Demo
              src={
                <>
                  <S>**</S>
                  <RS base="漢字" ruby="한자" />
                  <S>**</S>를 공부합니다.{"\n"}
                  <S>==</S>
                  <RS base="東京" ruby="とうきょう" />
                  <S>==</S>에서 보낸 사흘
                </>
              }
              out={
                <>
                  <p>
                    <strong>
                      <R base="漢字" ruby="한자" />
                    </strong>
                    를 공부합니다.
                  </p>
                  <p>
                    <mark>
                      <R base="東京" ruby="とうきょう" />
                    </mark>
                    에서 보낸 사흘
                  </p>
                </>
              }
            />

            <h3 className="pc-md-sub">❌ 잘못된 사용 예</h3>
            <p className="pc-md-p">
              세로 막대를 생략하거나, <b className="pc-md-sym">｜</b> 바로
              뒤 또는 <b className="pc-md-sym">《</b> 바로 앞에 공백이 있으면
              루비로 표시되지 않습니다. 루비 표기는 한 줄 안에 써야 하며,
              루비를 달 글자는 20자, 루비는 50자까지 쓸 수 있습니다.
            </p>
            <Demo
              src={
                <>
                  漢字<S>《</S>한자<S>》</S> ❌{"\n"}
                  <S>｜</S> 漢字<S>《</S>한자<S>》</S> ❌{"\n"}
                  <S>｜</S>漢字 <S>《</S>한자<S>》</S> ❌
                </>
              }
            />

            <div className="pc-note pc-md-note">
              <span className="pc-note-emoji" aria-hidden="true">
                💡
              </span>
              <div>
                <p>
                  루비를 표시하고 싶지 않다면 <code>메인 메뉴</code> &gt;{" "}
                  <code>앱 설정</code> &gt; <code>세부 설정</code>에서{" "}
                  <code>루비 표시</code>를 끌 수 있습니다. 끄면 기호가 그대로
                  보입니다.
                </p>
                <p>
                  루비가 있는 글은 줄 간격을 ‘좁게’로 설정해도 읽기 모드에서
                  ‘넓게’로 표시됩니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="pc-cta">
          <h2>서식에 대해 궁금한 점이 있나요?</h2>
          <p className="pc-cta-sub">
            궁금한 점이 있으시면 편하게 문의해주세요. 🙂
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              이메일 보내기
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
      <Footer path="/guide/markdown/" lang="ko" />

      <GoogleAnalytics />
    </>
  );
}
