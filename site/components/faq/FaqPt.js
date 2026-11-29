import GoogleAnalytics from "@/components/GoogleAnalytics";
import FaqDeepLinks from "@/components/faq/FaqDeepLinks";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned Portuguese FAQ — FaqEn's layout and meaning, rewritten from the
// legacy pt page (content/pt/faq.json, machine-translated) into warm, plain
// Brazilian Portuguese (the informal "você") with the app's own pt-br UI
// labels (história, artigo, Menu principal, Lixeira, Histórico de versões…).
// Sections and questions keep the legacy pt Notion block ids so existing
// #deep-links continue to work — the app's pt build links to the Google
// Drive files question (#b16e974104d9409c9313545d5a0a25d1).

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
    id: "39b9cb489e044383976ece516584bbaa",
    numeral: "I",
    title: "Geral",
    items: [
      {
        id: "502450d825b449b0934918434fc8efeb",
        q: "Outras pessoas podem ver o que eu escrevo?",
        a: (
          <p>
            Não, ninguém mais pode ver seus artigos. O PenCake não envia o que
            você escreve para nenhum servidor: tudo fica salvo apenas no seu
            dispositivo. Assim, você pode escrever o que quiser, até o que é
            mais pessoal, sem se preocupar com a possibilidade de outras
            pessoas lerem. Essa é uma das características mais importantes do
            PenCake. Mesmo quando você usa a sincronização, seus arquivos ficam
            salvos apenas na sua própria conta do Google Drive ou do iCloud.
            Ninguém mais tem acesso a eles, nem mesmo nós.
          </p>
        ),
      },
      {
        id: "44221e19bc474b19bb0b89f490a26281",
        q: "Posso usar o app em vários dispositivos com a mesma conta?",
        a: (
          <p>
            Sim. Com o recurso de sincronização do app, você pode conectar
            vários dispositivos pela mesma conta de armazenamento em nuvem. No
            momento, o PenCake é compatível com o Google Drive e o iCloud. Com o
            Google Drive, você pode sincronizar entre plataformas diferentes:
            Android, iOS, Windows e macOS.
          </p>
        ),
      },
      {
        id: "63a53bbefddf45c9963cdf993bf95833",
        q: "Vou perder meus artigos se trocar de celular ou apagar o app?",
        a: (
          <>
            <p>
              Sim. Se você não usar a sincronização, todos os seus artigos
              serão perdidos. Isso acontece porque eles não são enviados para
              nenhum servidor: ficam salvos apenas no seu dispositivo. Por isso,
              recomendamos muito que você ative a sincronização.
            </p>
            <p>
              Quando você sincroniza, é feito um backup dos seus artigos no
              armazenamento em nuvem de sua escolha, como o Google Drive. Assim,
              mesmo que troque de celular ou reinstale o app, você pode
              restaurar todos os seus artigos ao se conectar novamente à mesma
              conta na nuvem.
            </p>
            <Note>
              Na versão gratuita, só a sincronização manual está disponível.
              Por isso, recomendamos tocar no botão{" "}
              <code>Sincronizar agora</code> com frequência para manter seus
              dados atualizados.
            </Note>
          </>
        ),
      },
      {
        id: "a14d242a4ec044618da35dea13bd3e0f",
        q: "Esqueci minha senha.",
        a: (
          <>
            <p>Não se preocupe: é só nos enviar um e-mail que ajudamos você a recuperá-la.</p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "171b36e3de75485c8b937ea6a7af0e98",
    numeral: "II",
    title: "Como usar",
    items: [
      {
        id: "311a8cbbc1224919a1257ad1f6cdd4cd",
        q: "Posso restaurar artigos apagados?",
        a: (
          <p>
            Sim. Os artigos apagados vão temporariamente para a Lixeira e podem
            ser restaurados em até 30&nbsp;dias. Depois desse prazo, são
            excluídos definitivamente. Para abrir a Lixeira, pressione e segure o
            botão do <code>menu principal</code>: a{" "}
            <code>lista de histórias</code> vai se abrir. Em seguida, toque no
            botão de <code>menu</code> no canto superior direito da tela.
          </p>
        ),
      },
      {
        id: "102cd9da294241a687c67d3ac26216be",
        q: "Não encontro a Lixeira.",
        a: (
          <p>
            Para abrir a Lixeira, pressione e segure o botão do{" "}
            <code>menu principal</code>: a <code>lista de histórias</code> vai
            se abrir. Em seguida, toque no botão de <code>menu</code> no canto
            superior direito. Os artigos apagados ficam na Lixeira por
            30&nbsp;dias antes de serem excluídos definitivamente.
          </p>
        ),
      },
      {
        id: "ac83c2b967ca4c6aa25b1e8861dc6609",
        q: "Editei um artigo sem querer. Posso voltar a uma versão anterior?",
        a: (
          <p>
            Sim. Toque no botão de <code>menu</code> no canto inferior direito
            da <code>tela do artigo</code> para abrir o{" "}
            <code>Histórico de versões</code>. Lá, você pode ver todas as
            alterações feitas no artigo e, se precisar, voltar a uma versão
            anterior. O histórico de alterações é mantido por 3&nbsp;dias na
            versão gratuita e por 90&nbsp;dias na versão Premium.
          </p>
        ),
      },
      {
        id: "169d9cd131344208aafd58b5b07c97a5",
        q: "Posso mudar a ordenação dos artigos?",
        a: (
          <p>
            Sim. Para mudar a ordem, pressione e segure o título de uma história. No
            momento, há quatro opções: por título de A a Z, por título de Z a A,
            mais recentes primeiro e mais antigos primeiro. Também planejamos
            adicionar a ordenação pela última edição e por número. Ainda não é
            possível reorganizar os artigos manualmente, mas esperamos oferecer
            isso em uma próxima atualização.
          </p>
        ),
      },
      {
        id: "fe3652843b2849a8a46e4a416e2755e7",
        q: "Posso mudar a ordem das histórias?",
        a: (
          <p>
            Sim. Pressione e segure o botão do <code>menu principal</code> para
            abrir a <code>lista de histórias</code>. Depois, pressione e segure o
            título de uma história e arraste-o para organizar a lista do jeito
            que quiser.
          </p>
        ),
      },
      {
        id: "ad3d861de89049fab73b7f8c01e12a59",
        q: "Como posso ir direto para uma história específica?",
        a: (
          <p>
            Pressione e segure o botão do <code>menu principal</code> para abrir a{" "}
            <code>lista de histórias</code>. Depois, toque no título da
            história que você quer abrir. Também dá para mudar a ordem das
            histórias: pressione e segure um título e arraste-o para outra posição.
          </p>
        ),
      },
      {
        id: "2fb65eb0e87a4257a63bdbd203c00720",
        q: "Posso organizar as histórias em pastas?",
        a: (
          <p>
            Sim, o PenCake tem pastas. Pressione e segure o botão do{" "}
            <code>menu principal</code> para abrir a{" "}
            <code>lista de histórias</code>. Toque no botão <code>+</code> no
            canto superior esquerdo para criar uma nova pasta. Depois de
            criá-la, você pode colocar uma história dentro dela: pressione e segure
            o título da história e arraste-o para baixo da pasta. Toque em uma
            pasta para recolhê-la ou expandi-la.
          </p>
        ),
      },
      {
        id: "933608c4105f42f29d388a7e175807b0",
        q: "Como posso editar ou excluir uma pasta?",
        a: <p>Para editar ou excluir uma pasta, é só deslizá-la para a esquerda ou para a direita.</p>,
      },
      {
        id: "eb269890b7d648fabcb089c3dfe2dc81",
        q: "Como posso excluir uma história?",
        a: (
          <p>
            Você pode excluir uma história em <code>Menu principal</code> &gt;{" "}
            <code>Esta história</code> &gt; <code>Remover história</code>.
            Todos os artigos da história vão para a Lixeira e ficam lá por
            30&nbsp;dias. Depois disso, são excluídos definitivamente.
          </p>
        ),
      },
    ],
  },
  {
    id: "def13bf517dc4ade8ec289303f57b402",
    numeral: "III",
    title: "Restaurar Premium",
    items: [
      {
        id: "21af5049eac140d4860f3d4875eefb93",
        q: "Ao tentar restaurar minha compra, o app diz que não há histórico de compras.",
        a: (
          <>
            <p>
              No Android, se houver várias contas do Google cadastradas no seu
              dispositivo, o sistema pode não conseguir obter o histórico de
              compras correto do Google Play. Para resolver, remova
              temporariamente todas as outras contas, exceto a que você usou
              na compra, e tente restaurar de novo. Pedimos desculpas pelo
              transtorno. Esse problema está relacionado à forma como o Google
              Play lida com várias contas. 🙏
            </p>
            <p>
              Se você estiver trocando de Android para iPhone (ou o contrário),
              lembre-se de que as compras não podem ser transferidas entre
              plataformas, porque as lojas de apps são diferentes. Mesmo assim,
              se você usar a sincronização, poderá continuar usando o Premium
              no novo dispositivo sem fazer uma nova compra.
            </p>
          </>
        ),
      },
      {
        id: "5d89d42a915a409faca5134e4fba1836",
        q: "Comprei o Premium. Preciso comprar de novo para cada dispositivo?",
        a: (
          <>
            <p>
              Não. Se você usar o recurso de sincronização do app, além dos
              seus artigos, o seu status Premium também é sincronizado. Ao
              vincular seu dispositivo atual a outro pela sincronização, você
              pode usar o Premium em todos os seus dispositivos sem comprá-lo de
              novo.
            </p>
            <p>
              Mesmo sem usar a sincronização, você pode restaurar o Premium sem
              pagar de novo, usando a função de restaurar compras — de um
              dispositivo Android para outro, ou de um Apple para outro. Para
              isso, acesse{" "}
              <code>Menu</code> &gt; <code>Configurações</code> &gt;{" "}
              <code>Premium</code> e toque no botão <code>Restaurar</code> no
              canto superior direito.
            </p>
          </>
        ),
      },
      {
        id: "db1153e196814ebab55b453b70ba7f07",
        q: "Comprei o Premium no Android. Preciso comprar de novo no iPhone?",
        a: (
          <>
            <p>
              Não. Se você usar o recurso de sincronização do app, você mantém
              tanto seus artigos quanto seu status Premium. Ao vincular seu
              dispositivo atual ao novo pela sincronização, você pode usar o
              Premium em todas as plataformas sem comprá-lo de novo. Mas, se
              você já se desfez do dispositivo anterior sem sincronizar, as
              compras não podem ser transferidas entre plataformas, porque as
              lojas de apps são diferentes. Nesse caso, fale conosco por e-mail
              e vamos ajudar você.
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
      {
        id: "b806b652d1954487a8d6f7e6551d254a",
        q: "Comprei o Premium no iPhone. Preciso comprar de novo no Android?",
        a: (
          <>
            <p>
              Não. Se você usar o recurso de sincronização do app, você mantém
              tanto seus artigos quanto seu status Premium. Ao vincular seu
              dispositivo atual ao novo pela sincronização, você pode usar o
              Premium em todas as plataformas sem comprá-lo de novo. Mas, se
              você já se desfez do dispositivo anterior sem sincronizar, as
              compras não podem ser transferidas entre plataformas, porque as
              lojas de apps são diferentes. Nesse caso, fale conosco por e-mail
              e vamos ajudar você.
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "29682f4c05444308afda6ef0c7a60dfa",
    numeral: "IV",
    title: "Sincronização",
    items: [
      {
        id: "2cc078eb3380460e949ac3afecfa6435",
        q: "A sincronização com o iCloud parece não funcionar. O que posso fazer?",
        a: (
          <>
            <p>
              A sincronização com o iCloud é totalmente gerenciada pelo iOS,
              inclusive o envio e o download de arquivos. Infelizmente, às vezes
              o iOS atrasa ou até pausa essas transferências. Como o app não tem
              controle sobre isso, a sincronização pode parecer lenta ou
              travada.
            </p>
            <p>Pedimos desculpas pelo transtorno. Veja o que você pode tentar:</p>
            <ol>
              <li>
                Nos ajustes do iCloud do seu dispositivo, desative o iCloud
                Drive, espere alguns segundos e ative-o de novo.
              </li>
              <li>
                Abra o app Arquivos e confira se você consegue ver seus outros
                arquivos no iCloud Drive.
              </li>
              <li>
                Se tudo estiver normal, espere alguns minutos e tente
                sincronizar de novo no app PenCake.
              </li>
            </ol>
            <p>
              Se preferir uma sincronização mais estável, recomendamos usar o
              Google Drive. Ao contrário do iCloud, com o Google Drive o próprio
              app gerencia o envio e o download dos arquivos, então esse
              problema não acontece. Além disso, com o Google Drive você pode
              sincronizar não só entre iOS e Android, mas até com PCs Windows.
            </p>
          </>
        ),
      },
      {
        id: "b16e974104d9409c9313545d5a0a25d1",
        q: "Sincronizei com o Google Drive, mas não vejo nenhum arquivo lá. Por quê?",
        a: (
          <>
            <p>
              Os dados sincronizados com o Google Drive ficam salvos na{" "}
              <code>Pasta de dados do aplicativo</code>, uma área oculta do seu
              Google Drive. Você não consegue ver os arquivos diretamente, mas
              pode conferir quanto espaço eles ocupam.
            </p>
            <p>
              Usamos essa pasta, e não a <code>Pasta do usuário</code> comum,
              para manter seus dados seguros: se eles ficassem na pasta do
              usuário, poderiam ser apagados ou alterados por acidente.
            </p>
            <p>
              Com a{" "}
              <a href="/pt/download/desktop/">versão desktop do PenCake</a>,
              você pode escrever e editar seus artigos diretamente no
              computador.
            </p>
          </>
        ),
      },
      {
        id: "cfddeb9098df47a48dc5ac2732e84315",
        q: "Como posso ver o tamanho dos dados sincronizados com o Google Drive?",
        a: (
          <>
            <ol>
              <li>
                Acesse o Google Drive no navegador do computador:{" "}
                <a href="https://drive.google.com/">https://drive.google.com/</a>
              </li>
              <li>
                Clique no ícone ⚙️ <code>Configurações</code> no canto superior
                direito.
              </li>
              <li>
                Selecione <code>Configurações</code> &gt;{" "}
                <code>Gerenciar aplicativos</code>.
              </li>
              <li>
                Aparece a lista de apps que usam a Pasta de dados do
                aplicativo.
              </li>
              <li>Ao lado do PenCake, aparece quanto espaço os dados ocupam.</li>
            </ol>
            <Note>
              <strong>CUIDADO:</strong> se você clicar em{" "}
              <code>Excluir dados ocultos do app</code> aqui, todos os dados
              sincronizados serão apagados definitivamente!
            </Note>
          </>
        ),
      },
      {
        id: "374953b609f14d2882232c5e72ea4810",
        q: "Aparece o erro [403] storageQuotaExceeded. O que isso significa?",
        a: (
          <p>
            Esse erro significa que a sincronização não pode continuar porque
            o armazenamento do seu Google Drive está cheio. Você pode ver quanto
            espaço está usando na{" "}
            <a href="https://myaccount.google.com/">página da sua Conta do Google</a>.
            Observe que todos os serviços do Google (como Gmail, Google Fotos e
            Drive) compartilham o mesmo espaço de armazenamento.
          </p>
        ),
      },
      {
        id: "0b0c01b19501441aa9debcf1d7a541ba",
        q: "Posso sincronizar entre iPhone e Android?",
        a: (
          <p>
            Sim. Com o Google Drive, a sincronização funciona tanto no iPhone
            quanto no Android. Já o iCloud só está disponível em dispositivos
            Apple, então não dá para usá-lo para sincronizar com o Android.
          </p>
        ),
      },
    ],
  },
  {
    id: "7016eb277cc34d12bdde391c3bc19ee1",
    numeral: "V",
    title: "Planos futuros",
    items: [
      {
        id: "ee1058adf9d64a2dbbc6b0db63bfac80",
        q: "Há planos de lançar uma versão para PC ou Mac?",
        a: (
          <>
            <p>
              Sim! A versão desktop do PenCake já está disponível. Você pode
              baixá-la <a href="/pt/download/desktop/">aqui</a>.
            </p>
            <p>
              Lembre-se de que ainda é uma versão preliminar, não a definitiva,
              então alguns recursos podem não estar totalmente implementados.
              Além disso, o app para desktop está disponível apenas para
              usuários Premium, mas os usuários da versão gratuita podem
              experimentá-lo com recursos limitados.
            </p>
          </>
        ),
      },
      {
        id: "41f0aa3af1004c1b99f860b72f7a658b",
        q: "É incômodo não ter pesquisa dentro do artigo. Vocês vão adicionar esse recurso?",
        a: (
          <p>
            Entendemos: pode ser frustrante ainda não ter uma pesquisa dentro
            do artigo. Estamos considerando seriamente esse recurso como uma
            das próximas grandes novidades e faremos o possível para
            disponibilizá-lo o quanto antes.
          </p>
        ),
      },
      {
        id: "c18ce98a9157410e8274612cb94d2d02",
        q: "Eu gostaria de ter opções de formatação como negrito, itálico, tamanho, cor e destaque.",
        a: (
          <>
            <p>
              Opções de formatação como negrito, itálico e destaque já estão
              disponíveis. No editor, há uma barra de ferramentas de formatação
              logo acima do teclado. Deslize-a uma vez para o lado para ver as
              opções de formatação.
            </p>
            <p>
              O PenCake usa{" "}
              <a href="https://pt.wikipedia.org/wiki/Markdown">Markdown</a> para
              formatar o texto. Por enquanto, ele oferece suporte a negrito,
              itálico, sublinhado, tachado, destaque, títulos e linhas
              horizontais. A cor do texto ainda não é suportada, mas estamos
              estudando a possibilidade de adicioná-la no futuro.
            </p>
          </>
        ),
      },
      {
        id: "ab6ce02c7b554e069dfcbe5d3a0bd9eb",
        q: "Eu queria poder mudar livremente a ordem dos artigos.",
        a: (
          <p>
            Planejamos adicionar, no futuro, um recurso para reordenar os
            artigos livremente. Enquanto isso, você pode controlar a ordem
            manualmente ajustando a data dos artigos (ao ordenar por data).
            Outra opção é colocar números como 01, 02 etc. no início de cada
            título: assim, ao ordenar por título, eles ficam na ordem que você
            quiser.
          </p>
        ),
      },
    ],
  },
];

export default function FaqPt() {
  return (
    <>
      <TopNav home="/pt/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Ajuda</Kicker>
          <h1>Perguntas frequentes</h1>
          <p className="pc-hero-sub">
            Tudo sobre privacidade, uso diário, Premium e sincronização, com
            respostas de quem faz o PenCake.
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-faq-contents">
          <nav className="pc-toc" aria-label="Seções das perguntas frequentes">
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                <span className="pc-faq-toc-num">{s.numeral}</span>
                <span className="pc-toc-label">{s.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-toc-hint">{s.items.length} perguntas</span>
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
          <h2>Ainda tem dúvidas?</h2>
          <p className="pc-cta-sub">
            Ficamos felizes em ajudar. Envie um e-mail quando quiser. 😊
          </p>
          <div className="pc-actions">
            <a className="pc-btn pc-btn-primary" href="mailto:pencake.app@gmail.com">
              Fale conosco
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/faq/" lang="pt" />

      <GoogleAnalytics />
      <FaqDeepLinks />
    </>
  );
}
