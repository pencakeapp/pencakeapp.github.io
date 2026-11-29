import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Portuguese privacy policy — PrivacyEn/Ko's layout. The legacy
// Portuguese copy (content/pt/privacy.json) is reworded into plain Brazilian
// Portuguese clause for clause against the Korean policy — same clauses,
// same bold spans, nothing added or dropped — and, like the Korean policy,
// the targeted-ads line names no "third parties". The policy itself speaks
// impersonally of "o usuário"; only the contact box uses você.
// Sections keep their legacy Notion block ids so #deep-links keep working.

const SECTIONS = [
  {
    id: "e09805ce24f84ccab076fe67a3a94665",
    numeral: "I",
    title: "Conteúdo criado pelo usuário",
  },
  {
    id: "60c05038ebac44828e89c1aca3f6de94",
    numeral: "II",
    title: "Identificador de usuário do Google",
  },
  {
    id: "7a56196b767c49d0a70c272e30f22fc6",
    numeral: "III",
    title: "Informações anonimizadas de uso do produto",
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

export default function PrivacyPt() {
  return (
    <>
      <TopNav home="/pt/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Seus dados</Kicker>
          <h1>Política de privacidade</h1>
          <p className="pc-hero-sub">
            Este documento é a política de privacidade do PenCake, um serviço
            da Diffathy&nbsp;Inc.
          </p>
          <p className="pc-prv-updated">
            Última atualização: 29 de dezembro de 2020
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-prv-contents">
          <nav className="pc-toc" aria-label="Seções da política">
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

        {/* ——— I. Conteúdo criado pelo usuário ——— */}
        <section className="pc-part" aria-label={SECTIONS[0].title}>
          <PartHead section={SECTIONS[0]} />
          <div className="pc-prose">
            <p>
              <strong>
                Todo o conteúdo que o usuário cria no PenCake é armazenado
                apenas no dispositivo do próprio usuário.
              </strong>{" "}
              O PenCake não transfere o conteúdo criado pelo usuário para
              servidores externos nem o armazena neles. O PenCake não mantém
              nenhum servidor próprio para armazenar o conteúdo criado pelo
              usuário. Portanto, a Diffathy Inc não possui nem coleta o
              conteúdo criado pelo usuário.
            </p>
            <h3 id="09d8c4dabc92457793892c02f48d9862">
              Ao usar a função de sincronização
            </h3>
            <p>
              Quando a função de sincronização oferecida pelo PenCake é usada, o
              conteúdo criado pelo usuário é armazenado não apenas no
              dispositivo do usuário,{" "}
              <strong>
                mas também no armazenamento em nuvem de terceiros, na conta do
                próprio usuário.
              </strong>{" "}
              O conteúdo do usuário não é armazenado em nenhum outro lugar.
            </p>
            <p>
              Se o usuário tiver vários dispositivos e cada um deles estiver
              conectado para sincronizar com o armazenamento em nuvem de uma
              mesma conta, todos os dispositivos guardarão o mesmo conteúdo do
              usuário.
            </p>
            <p>
              Os serviços de armazenamento em nuvem que podem ser sincronizados
              com o PenCake incluem o iCloud Drive e o Google Drive. A política
              de privacidade aplicável a cada serviço de armazenamento em nuvem
              é regida pelo acordo entre cada provedor do serviço e o usuário.
            </p>
          </div>
        </section>

        {/* ——— II. Identificador de usuário do Google ——— */}
        <section className="pc-part" aria-label={SECTIONS[1].title}>
          <PartHead section={SECTIONS[1]} />
          <div className="pc-prose">
            <p>
              Quando o usuário faz login no Google Drive para configurar a
              sincronização, o Google coleta o identificador de usuário para
              gerenciar a autenticação OAuth. As orientações oficiais do Google
              a esse respeito podem ser consultadas{" "}
              <a href="https://developers.google.com/identity/sign-in/ios/app-privacy">
                neste documento
              </a>
              .
            </p>
          </div>
        </section>

        {/* ——— III. Informações anonimizadas de uso do produto ——— */}
        <section className="pc-part" aria-label={SECTIONS[2].title}>
          <PartHead section={SECTIONS[2]} />
          <div className="pc-prose">
            <p>
              Para melhorar o produto por meio da análise das estatísticas de
              usuários e do uso das funções do produto, o PenCake usa o{" "}
              <a href="https://firebase.google.com/docs/analytics">
                Firebase Analytics
              </a>
              , um serviço do Google. Também usa o{" "}
              <a href="https://firebase.google.com/docs/crashlytics">
                Firebase Crashlytics
              </a>{" "}
              para analisar os encerramentos inesperados do aplicativo. Além
              disso, para a configuração remota do produto, usa o{" "}
              <a href="https://firebase.google.com/docs/remote-config">
                Firebase Remote Config
              </a>
              . Esses serviços coletam informações anonimizadas de uso do
              produto que não estão vinculadas à identidade do usuário. Não
              usamos essas informações para nenhuma outra finalidade além das
              descritas acima. Por exemplo, não usamos as informações coletadas
              para publicidade direcionada nem as fornecemos para esse fim.
            </p>
            <p>As informações coletadas por cada serviço são as seguintes.</p>
            <h3 id="3e18301b402f4cab93075fafb485f79d">
              Informações coletadas por todos os serviços
            </h3>
            <p>
              Modelo do dispositivo, sistema operacional, ID do pacote do
              aplicativo, plataforma de desenvolvimento
            </p>
            <h3 id="47448944c38044efb269506e51f9e341">Firebase Analytics</h3>
            <p>
              Eventos de interação com o produto, como a abertura do
              aplicativo, a atualização do aplicativo e a duração da sessão.
            </p>
            <p>
              Identificador da instância do aplicativo, endereço IP anonimizado
              etc.
            </p>
            <p>Vendor identifier (iOS), Advertising ID (Android)</p>
            <h3 id="3d8c0536376347dc8f9271fd4451cd96">Firebase Crashlytics</h3>
            <p>
              Informações relacionadas às falhas do aplicativo (stack traces,
              relevant application state, custom keys, logs)
            </p>
            <h3 id="6a58d9b33fb44625b7b7d5db4c3b424d">Firebase Remote Config</h3>
            <p>Nenhuma informação adicional é coletada.</p>
            <p>
              Para mais detalhes, consulte os dois documentos do Google
              indicados abaixo.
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
          <h2>Ficou com alguma dúvida?</h2>
          <p className="pc-cta-sub">
            💁🏻 Se tiver alguma pergunta, é só nos enviar um e-mail.
          </p>
          <div className="pc-actions">
            <a
              className="pc-btn pc-btn-primary"
              href="mailto:pencake.app@gmail.com"
            >
              Fale conosco
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/privacy/" lang="pt" />

      <GoogleAnalytics />
    </>
  );
}
