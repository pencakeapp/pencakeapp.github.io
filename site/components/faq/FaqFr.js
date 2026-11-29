import GoogleAnalytics from "@/components/GoogleAnalytics";
import FaqDeepLinks from "@/components/faq/FaqDeepLinks";
import Footer from "@/components/pc/Footer";
import Kicker from "@/components/pc/Kicker";
import TopNav from "@/components/pc/TopNav";

// Redesigned French FAQ — FaqEn's layout and meaning, rewritten from the
// legacy fr page (content/fr/faq.json, machine-translated) into warm, plain
// French (the informal "tu" of the app's French style guide) with the app's
// own fr UI labels (histoire, écrit, Menu principal, Corbeille, Historique
// des versions…). Sections and questions keep the legacy fr Notion block ids
// — the French export reused the English page's ids, so they match FaqEn —
// so existing #deep-links continue to work: the app's fr build links to the
// Google Drive files question (#f6052d5960f44f80a9d203216e2c6b65).
// French typography: a narrow no-break space (U+202F) before ; ! ? and a
// no-break space (U+00A0) before :, written as escapes in JS strings and as
// &#8239; / &nbsp; in JSX text so no invisible character sits in the source.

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
    title: "Général",
    items: [
      {
        id: "3e6eaae9d0c94152b74454560d5c36f4",
        q: "D’autres personnes peuvent-elles voir ce que j’écris\u202f?",
        a: (
          <p>
            Non, personne d’autre ne peut voir tes écrits. PenCake n’envoie ton
            contenu sur aucun serveur&nbsp;: tout est enregistré uniquement sur
            ton appareil. Tu peux donc écrire ce que tu veux, même ce qu’il y a
            de plus personnel, sans craindre que quelqu’un d’autre le lise.
            C’est l’une des caractéristiques les plus importantes de PenCake.
            Même quand tu utilises la synchronisation, tes fichiers sont
            enregistrés uniquement dans ton propre compte Google Drive ou
            iCloud. Personne d’autre n’y a accès, pas même nous.
          </p>
        ),
      },
      {
        id: "ed9bf12a61484060ac568091d4e58663",
        q: "Puis-je utiliser l’appli sur plusieurs appareils avec le même compte\u202f?",
        a: (
          <p>
            Oui. Grâce à la fonction de synchronisation de l’appli, tu peux
            connecter plusieurs appareils au même compte de stockage cloud.
            PenCake prend actuellement en charge Google Drive et iCloud. Avec
            Google Drive, tu peux synchroniser entre différentes
            plateformes&nbsp;: Android, iOS, Windows et macOS.
          </p>
        ),
      },
      {
        id: "4be845820ec9490b93617301bc91c98c",
        q: "Vais-je perdre mes écrits si je change de téléphone ou si je supprime l’appli\u202f?",
        a: (
          <>
            <p>
              Oui. Si tu n’utilises pas la synchronisation, tous tes écrits
              seront perdus, car ils ne sont envoyés sur aucun serveur&nbsp;:
              ils sont enregistrés uniquement sur ton appareil. C’est pourquoi
              nous te recommandons vivement d’activer la synchronisation.
            </p>
            <p>
              Si tu synchronises, tes écrits sont sauvegardés dans le stockage
              cloud de ton choix, comme Google Drive. Ainsi, même si tu changes
              de téléphone ou réinstalles l’appli, tu peux restaurer tous tes
              écrits en te reconnectant au même compte cloud.
            </p>
            <Note>
              Dans la version gratuite, seule la synchronisation manuelle est
              disponible. Nous te recommandons donc de toucher régulièrement le
              bouton <code>Synchroniser maintenant</code> pour garder tes
              données à jour.
            </Note>
          </>
        ),
      },
      {
        id: "ae5c6615b9944c999f8298954a4e4f40",
        q: "J’ai oublié mon code d’accès.",
        a: (
          <>
            <p>Pas d’inquiétude&nbsp;: envoie-nous simplement un e-mail et nous t’aiderons à le récupérer.</p>
            {EMAIL_LINE}
          </>
        ),
      },
    ],
  },
  {
    id: "001fcb85b41b4d6ba812be4328cd437e",
    numeral: "II",
    title: "Utilisation",
    items: [
      {
        id: "ea8493f483de43d4b6426aa4424ffd94",
        q: "Puis-je restaurer des écrits supprimés\u202f?",
        a: (
          <p>
            Oui. Les écrits supprimés sont placés temporairement dans la
            Corbeille, et tu peux les restaurer dans un délai de
            30&nbsp;jours. Passé ce délai, ils sont effacés définitivement.
            Pour ouvrir la Corbeille, appuie longuement sur le bouton du{" "}
            <code>menu principal</code>&nbsp;: la{" "}
            <code>liste des histoires</code> s’ouvre. Touche ensuite le bouton{" "}
            <code>menu</code> en haut à droite de l’écran.
          </p>
        ),
      },
      {
        id: "6006864c1f8d4a9e8e3a88bc7c96d9ae",
        q: "Je ne trouve pas la Corbeille.",
        a: (
          <p>
            Pour ouvrir la Corbeille, appuie longuement sur le bouton du{" "}
            <code>menu principal</code>&nbsp;: la{" "}
            <code>liste des histoires</code> s’ouvre. Touche ensuite le bouton{" "}
            <code>menu</code> en haut à droite. Les écrits supprimés restent
            dans la Corbeille pendant 30&nbsp;jours avant d’être effacés
            définitivement.
          </p>
        ),
      },
      {
        id: "884e67945f2a431da2ca47c062f5c1c1",
        q: "J’ai modifié un écrit par erreur. Puis-je revenir à une version précédente\u202f?",
        a: (
          <p>
            Oui. Touche le bouton <code>menu</code> en bas à droite de
            l’<code>écran de l’écrit</code> pour ouvrir
            l’<code>Historique des versions</code>. Tu y verras toutes les
            modifications apportées à l’écrit et, si besoin, tu pourras revenir
            à une version précédente. L’historique des modifications est
            conservé 3&nbsp;jours dans la version gratuite et 90&nbsp;jours
            dans la version Premium.
          </p>
        ),
      },
      {
        id: "7705a65e95ef48cf8f02354605b45fdb",
        q: "Puis-je changer l’ordre de tri des écrits\u202f?",
        a: (
          <p>
            Oui. Pour changer l’ordre de tri, appuie longuement sur le titre
            d’une histoire. Quatre options de tri sont disponibles pour
            l’instant&nbsp;: ordre alphabétique, ordre alphabétique inverse,
            plus récents d’abord et plus anciens d’abord. Nous prévoyons aussi
            d’ajouter le tri par dernière modification et par numéro. Il n’est
            pas encore possible de réorganiser les écrits à la main, mais nous
            espérons le proposer dans une prochaine mise à jour.
          </p>
        ),
      },
      {
        id: "4732421313f04af38721f3fce4fb79f6",
        q: "Puis-je changer l’ordre des histoires\u202f?",
        a: (
          <p>
            Oui. Appuie longuement sur le bouton du <code>menu principal</code>{" "}
            pour ouvrir la <code>liste des histoires</code>. Ensuite, appuie
            longuement sur le titre d’une histoire et fais-le glisser pour
            réorganiser la liste comme tu veux.
          </p>
        ),
      },
      {
        id: "3bb1654e8fa541d4aa95dc162c2d2fc1",
        q: "Comment aller rapidement à une histoire précise\u202f?",
        a: (
          <p>
            Appuie longuement sur le bouton du <code>menu principal</code> pour
            ouvrir la <code>liste des histoires</code>. Ensuite, touche le
            titre de l’histoire que tu veux ouvrir. Tu peux aussi changer
            l’ordre des histoires&nbsp;: appuie longuement sur un titre et
            fais-le glisser à un autre endroit.
          </p>
        ),
      },
      {
        id: "7d43cf87e1264d76839abb743b9e243d",
        q: "Puis-je ranger mes histoires dans des dossiers\u202f?",
        a: (
          <p>
            Oui, PenCake prend en charge les dossiers. Appuie longuement sur le
            bouton du <code>menu principal</code> pour ouvrir la{" "}
            <code>liste des histoires</code>. Touche le bouton <code>+</code>{" "}
            en haut à gauche pour créer un dossier. Une fois le dossier créé,
            tu peux y déplacer une histoire&nbsp;: appuie longuement sur le
            titre de l’histoire et fais-le glisser sous le dossier. Touche un
            dossier pour le replier ou le déplier.
          </p>
        ),
      },
      {
        id: "77c7e2dc521a424a97a2a1ed77fcdd7e",
        q: "Comment modifier ou supprimer un dossier\u202f?",
        a: <p>Il te suffit de balayer le dossier vers la gauche ou vers la droite pour le modifier ou le supprimer.</p>,
      },
      {
        id: "06d7df01fb1b4642bce45038d3384935",
        q: "Comment supprimer une histoire\u202f?",
        a: (
          <p>
            Pour supprimer une histoire, va dans <code>Menu principal</code>{" "}
            &gt; <code>Cette histoire</code> &gt;{" "}
            <code>Supprimer l'histoire</code>. Tous les écrits de l’histoire
            seront déplacés dans la Corbeille et y resteront pendant
            30&nbsp;jours. Ils seront ensuite effacés définitivement.
          </p>
        ),
      },
    ],
  },
  {
    id: "c5928561d29146958c50dc4327bc930a",
    numeral: "III",
    title: "Restaurer Premium",
    items: [
      {
        id: "26345e7e73684fe9960f61938d896009",
        q: "Quand j’essaie de restaurer mon achat, l’appli indique qu’il n’y a aucun historique d’achat.",
        a: (
          <>
            <p>
              Sur Android, si plusieurs comptes Google sont enregistrés sur ton
              appareil, il arrive que le système ne parvienne pas à récupérer
              le bon historique d’achat sur Google Play. Pour régler le
              problème, retire temporairement tous les comptes sauf celui que
              tu as utilisé pour l’achat, puis réessaie la restauration. Toutes
              nos excuses pour ce désagrément. Ce problème est lié à la façon
              dont Google Play gère plusieurs comptes. 🙏
            </p>
            <p>
              Si tu passes d’Android à iPhone (ou l’inverse), sache que les
              achats ne peuvent pas être transférés d’une plateforme à l’autre,
              car les boutiques d’applications sont différentes. Toutefois, si
              tu utilises la synchronisation, tu peux continuer à utiliser
              Premium sur ton nouvel appareil sans effectuer de nouvel achat.
            </p>
          </>
        ),
      },
      {
        id: "5727cbaccd894c9fbef68f7dc3eba25f",
        q: "J’ai acheté Premium. Dois-je l’acheter à nouveau pour chaque appareil\u202f?",
        a: (
          <>
            <p>
              Non. Si tu utilises la fonction de synchronisation de l’appli,
              ton statut Premium est synchronisé en plus de tes écrits. En
              reliant ton appareil actuel à un autre grâce à la
              synchronisation, tu peux profiter de Premium sur tous tes
              appareils sans l’acheter à nouveau.
            </p>
            <p>
              Même sans synchronisation, tu peux restaurer Premium sans payer à
              nouveau grâce à la fonction de restauration des achats, d’un
              appareil Android à un autre ou d’un appareil Apple à un autre.
              Pour cela, va dans <code>Menu</code> &gt; <code>Réglages</code>{" "}
              &gt; <code>Premium</code>, puis touche le bouton{" "}
              <code>Restaurer</code> en haut à droite.
            </p>
          </>
        ),
      },
      {
        id: "f403f6cd04b147d290554dc4cd812de7",
        q: "J’ai acheté Premium sur Android. Dois-je l’acheter à nouveau sur iPhone\u202f?",
        a: (
          <>
            <p>
              Non. Si tu utilises la fonction de synchronisation de l’appli, tu
              conserves à la fois tes écrits et ton statut Premium. En reliant
              ton appareil actuel au nouveau grâce à la synchronisation, tu
              peux utiliser Premium sur toutes les plateformes sans l’acheter à
              nouveau. En revanche, si tu n’as plus ton ancien appareil et que
              tu ne l’avais pas synchronisé, les achats ne peuvent pas être
              transférés d’une plateforme à l’autre, car les boutiques
              d’applications sont différentes. Dans ce cas, écris-nous par
              e-mail et nous t’aiderons.
            </p>
            {EMAIL_LINE}
          </>
        ),
      },
      {
        id: "e40902ffa83e445a91e25d202af0bc07",
        q: "J’ai acheté Premium sur iPhone. Dois-je l’acheter à nouveau sur Android\u202f?",
        a: (
          <>
            <p>
              Non. Si tu utilises la fonction de synchronisation de l’appli, tu
              conserves à la fois tes écrits et ton statut Premium. En reliant
              ton appareil actuel au nouveau grâce à la synchronisation, tu
              peux utiliser Premium sur toutes les plateformes sans l’acheter à
              nouveau. En revanche, si tu n’as plus ton ancien appareil et que
              tu ne l’avais pas synchronisé, les achats ne peuvent pas être
              transférés d’une plateforme à l’autre, car les boutiques
              d’applications sont différentes. Dans ce cas, écris-nous par
              e-mail et nous t’aiderons.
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
    title: "Synchronisation",
    items: [
      {
        id: "078a22a774684838a0d37fd5af37656b",
        q: "La synchronisation avec iCloud ne semble pas fonctionner. Que faire\u202f?",
        a: (
          <>
            <p>
              La synchronisation avec iCloud est entièrement gérée par iOS, y
              compris l’envoi et le téléchargement des fichiers.
              Malheureusement, il arrive qu’iOS retarde ces transferts, voire
              les suspende. Comme l’appli ne peut pas contrôler ce
              comportement, la synchronisation peut sembler lente ou bloquée.
            </p>
            <p>Toutes nos excuses pour ce désagrément. Voici ce que tu peux essayer&nbsp;:</p>
            <ol>
              <li>
                Dans les réglages iCloud de ton appareil, désactive iCloud
                Drive, attends quelques secondes, puis réactive-le.
              </li>
              <li>
                Ouvre l’appli Fichiers et vérifie que tu vois bien tes fichiers
                habituels dans iCloud Drive.
              </li>
              <li>
                Si tout semble normal, attends quelques minutes, puis relance
                la synchronisation dans l’appli PenCake.
              </li>
            </ol>
            <p>
              Si tu préfères une synchronisation plus stable, nous te
              recommandons Google Drive. Contrairement à iCloud, Google Drive
              permet à l’appli de gérer elle-même l’envoi et le téléchargement
              des fichiers, si bien que ce problème ne se produit pas. De plus,
              avec Google Drive, tu peux synchroniser non seulement entre iOS
              et Android, mais aussi avec des PC Windows.
            </p>
          </>
        ),
      },
      {
        id: "f6052d5960f44f80a9d203216e2c6b65",
        q: "J’ai synchronisé avec Google Drive, mais je n’y vois aucun fichier. Pourquoi\u202f?",
        a: (
          <>
            <p>
              Les données synchronisées avec Google Drive sont enregistrées dans
              le <code>Dossier de données d'application</code>, une zone masquée
              de ton Google Drive. Tu ne peux pas voir les fichiers
              directement, mais tu peux vérifier l’espace qu’ils occupent.
            </p>
            <p>
              Nous utilisons ce dossier plutôt que le{" "}
              <code>Dossier utilisateur</code> habituel pour protéger tes
              données&nbsp;: enregistrées dans le dossier utilisateur, elles
              pourraient être supprimées ou modifiées par accident.
            </p>
            <p>
              Avec la{" "}
              <a href="/fr/download/desktop/">version ordinateur de PenCake</a>,
              tu peux rédiger et modifier tes écrits directement sur ton PC ou
              ton Mac.
            </p>
          </>
        ),
      },
      {
        id: "b426de7b41b64df78c013b6ca99813f0",
        q: "Comment connaître la taille des données synchronisées avec Google Drive\u202f?",
        a: (
          <>
            <ol>
              <li>
                Ouvre Google Drive dans le navigateur de ton ordinateur&nbsp;:{" "}
                <a href="https://drive.google.com/">https://drive.google.com/</a>
              </li>
              <li>
                Clique sur l’icône ⚙️ <code>Paramètres</code> en haut à droite.
              </li>
              <li>
                Sélectionne <code>Paramètres</code> &gt;{" "}
                <code>Gérer les applications</code>.
              </li>
              <li>
                Tu verras la liste des applications qui utilisent le dossier de
                données d’application.
              </li>
              <li>Sous PenCake s’affiche la quantité de données utilisée.</li>
            </ol>
            <Note>
              <strong>ATTENTION&nbsp;:</strong> si tu cliques ici sur{" "}
              <code className="pc-code-long">
                Supprimer les données d'application masquées
              </code>
              , toutes les données synchronisées seront effacées
              définitivement&#8239;!
            </Note>
          </>
        ),
      },
      {
        id: "1babefd5663c4d10ade889a399fb87bb",
        q: "J’obtiens l’erreur [403] storageQuotaExceeded. Qu’est-ce que ça veut dire\u202f?",
        a: (
          <p>
            Cette erreur signifie que la synchronisation ne peut pas continuer,
            car ton espace de stockage Google Drive est plein. Tu peux vérifier
            l’espace que tu utilises sur la{" "}
            <a href="https://myaccount.google.com/">page de ton compte Google</a>.
            Sache que tous les services Google (comme Gmail, Google Photos et
            Drive) partagent le même espace de stockage.
          </p>
        ),
      },
      {
        id: "025e3bfb40a54a418e6a3f3def0a01a0",
        q: "Puis-je synchroniser entre iPhone et Android\u202f?",
        a: (
          <p>
            Oui. Si tu synchronises avec Google Drive, cela fonctionne aussi
            bien sur iPhone que sur Android. En revanche, iCloud n’est
            disponible que sur les appareils Apple&nbsp;: il ne peut donc pas
            servir à synchroniser avec Android.
          </p>
        ),
      },
    ],
  },
  {
    id: "1bcb2acb5dd040d8a7c43a8ab9bebcdb",
    numeral: "V",
    title: "Projets à venir",
    items: [
      {
        id: "1f4c495fba834a5ebfad53edcedfb4d1",
        q: "Une version pour PC ou Mac est-elle prévue\u202f?",
        a: (
          <>
            <p>
              Oui, la version ordinateur de PenCake est déjà disponible&#8239;!
              Tu peux la télécharger <a href="/fr/download/desktop/">ici</a>.
            </p>
            <p>
              Note qu’il s’agit d’une version préliminaire, pas de la
              version définitive&nbsp;: certaines fonctionnalités ne sont
              peut-être pas encore complètement implémentées. Par ailleurs,
              l’appli pour ordinateur est réservée aux utilisateurs Premium,
              mais les utilisateurs de la version gratuite peuvent l’essayer
              avec des fonctionnalités limitées.
            </p>
          </>
        ),
      },
      {
        id: "79ebd8aa2d914a87b144f8f8c838750d",
        q: "Ne pas pouvoir faire de recherche dans un écrit, c’est gênant. Cette fonction sera-t-elle ajoutée\u202f?",
        a: (
          <p>
            Nous comprenons&nbsp;: ne pas encore pouvoir faire de recherche
            dans un écrit peut être frustrant. C’est l’une des prochaines
            grandes fonctionnalités que nous étudions de près, et nous ferons
            de notre mieux pour la proposer au plus vite.
          </p>
        ),
      },
      {
        id: "5501df8ea3ce4faa9f73e73042996bf4",
        q: "J’aimerais des options de mise en forme comme le gras, l’italique, la taille, la couleur et le surlignage.",
        a: (
          <>
            <p>
              Des options de mise en forme comme le gras, l’italique et le
              surlignage sont déjà disponibles. Dans l’éditeur, tu trouveras
              une barre d’outils de mise en forme juste au-dessus du clavier.
              Balaie-la une fois sur le côté pour faire apparaître les options.
            </p>
            <p>
              PenCake utilise le{" "}
              <a href="https://fr.wikipedia.org/wiki/Markdown">Markdown</a> pour
              la mise en forme. Sont pris en charge pour l’instant&nbsp;: le
              gras, l’italique, le souligné, le barré, le surlignage, les
              titres et les lignes horizontales. La couleur du texte n’est pas
              encore prise en charge, mais nous envisageons sérieusement de
              l’ajouter à l’avenir.
            </p>
          </>
        ),
      },
      {
        id: "730b8ef869c5446792fa154e9202c97d",
        q: "J’aimerais pouvoir changer librement l’ordre des écrits.",
        a: (
          <p>
            Nous prévoyons d’ajouter à l’avenir une fonction qui permettra de
            réorganiser librement les écrits. En attendant, tu peux contrôler
            l’ordre toi-même en modifiant la date de tes écrits (en affichage
            chronologique). Tu peux aussi ajouter des numéros comme 01, 02,
            etc. au début de chaque titre&nbsp;: avec le tri par titre, tes
            écrits s’afficheront dans l’ordre voulu.
          </p>
        ),
      },
    ],
  },
];

export default function FaqFr() {
  return (
    <>
      <TopNav home="/fr/" />

      <main>
        {/* ——— Title ——— */}
        <header className="pc-page-hero">
          <Kicker>Aide</Kicker>
          <h1>Questions fréquentes</h1>
          <p className="pc-hero-sub">
            Tout sur la confidentialité, l’utilisation au quotidien, Premium et
            la synchronisation, avec les réponses de l’équipe qui crée PenCake.
          </p>
        </header>

        {/* ——— Contents ——— */}
        <div className="pc-faq-contents">
          <nav className="pc-toc" aria-label="Sections des questions fréquentes">
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                <span className="pc-faq-toc-num">{s.numeral}</span>
                <span className="pc-toc-label">{s.title}</span>
                <span className="pc-toc-leader" />
                <span className="pc-toc-hint">{s.items.length} questions</span>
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
          <h2>Encore des questions&#8239;?</h2>
          <p className="pc-cta-sub">
            Nous t’aiderons avec plaisir. Écris-nous quand tu veux. 😊
          </p>
          <div className="pc-actions">
            <a className="pc-btn pc-btn-primary" href="mailto:pencake.app@gmail.com">
              Écris-nous
            </a>
          </div>
          <p className="pc-platforms">pencake.app@gmail.com</p>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <Footer path="/faq/" lang="fr" />

      <GoogleAnalytics />
      <FaqDeepLinks />
    </>
  );
}
