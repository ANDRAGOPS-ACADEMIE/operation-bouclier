/**
 * build-volet2.js — Volet 2 : trame d'appel DREETS Grand Est (CLAUDE.md §8).
 * Action préalable obligatoire avant toute conception commerciale.
 */
const H = require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/helpers');
const { P, LI, H1, H2, H3, B, N, tbl, box, spacer, pageBreak, cover, writeDoc, C, AlignmentType } = H;
const { E, DATE_DOC, DATE_RECH, F, f, MENTION_VERIF } = require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/data');

const OUT = '/home/user/operation-bouclier/preventeur-temps-partage';
const gris = { color: C.gris, italics: true, size: H.SZ.petit };

/** Bloc de prise de notes sous une question. */
const notes = (n = 3) => tbl([
  [{ t: 'Réponse obtenue', bold: true, color: C.navy, fill: C.bleuClair }],
  ...Array.from({ length: n }, () => [{ t: ' ' }]),
], { widths: [100], header: false, zebra: false });

/** Question à poser : énoncé verbatim, intention, relances, notes. */
function question(num, titre, verbatim, intention, relances) {
  const out = [H2(`Question ${num} — ${titre}`)];
  out.push(box(verbatim.map((v) => v), { titre: 'À dire', ton: 'or' }));
  out.push(spacer());
  out.push(P([B('Ce que l\'on cherche à obtenir : '), N(intention)]));
  out.push(P([B('Si la réponse reste floue, relancer :')], { after: 60 }));
  relances.forEach((r) => out.push(LI(r)));
  out.push(spacer());
  out.push(notes());
  out.push(spacer());
  return out;
}

async function build() {
  const ch = [];
  ch.push(...cover({
    titre: 'Trame d\'appel — DREETS Grand Est',
    sousTitre: 'Pré-qualification du profil avant dépôt de la demande d\'enregistrement IPRP',
    statut: {
      titre: 'Action préalable obligatoire',
      ton: 'alerte',
      texte: [
        'Cet appel conditionne l\'ensemble du projet. Tant que le retour de l\'administration n\'est pas positif sur la recevabilité de la voie de l\'expérience, aucun support commercial ne doit être diffusé.',
        'L\'objectif de l\'appel n\'est pas d\'obtenir un accord : une pré-qualification téléphonique n\'engage pas l\'administration. L\'objectif est de savoir si le dossier a une chance sérieuse, et ce qu\'il faut y mettre.',
      ],
    },
    meta: [
      ['Interlocuteur visé', 'DREETS Grand Est — pôle politique du travail'],
      ['Appelant', `${E.gerant}, ${E.raison}`],
      ['Objet', 'Recevabilité d\'une demande d\'enregistrement au titre de l\'expérience professionnelle'],
      ['Durée à prévoir', 'Quinze à vingt minutes'],
      ['Date de l\'appel', f('date et heure').t],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
  }));

  // 1. Enjeu
  ch.push(pageBreak(), H1('1. Pourquoi cet appel est bloquant'));
  ch.push(P('Le modèle économique du préventeur à temps partagé repose sur une qualité que Damien LEMORT ne détient pas encore : celle d\'intervenant en prévention des risques professionnels enregistré. Sans ce titre, l\'offre ne peut pas être présentée comme telle à une entreprise qui n\'a pas de compétence interne.'));
  ch.push(P('Or le dossier passera par la voie de l\'expérience professionnelle, faute de diplôme en santé et sécurité au travail parmi les associés. C\'est la voie la moins fréquente et la plus examinée. Un dépôt fait à l\'aveugle expose à un refus ou à une demande de complément qui décale le lancement de plusieurs mois.'));
  ch.push(P('L\'appel sert donc à trois choses : mesurer la recevabilité du profil, connaître les pièces réellement attendues, et éviter de construire un dossier sur une lecture erronée du texte.'));
  ch.push(spacer(), MENTION_VERIF());

  // 2. Préparation
  ch.push(H1('2. Avant de composer le numéro', { pageBreakBefore: true }));
  ch.push(H2('2.1. À avoir sous la main'));
  ch.push(tbl([
    ['Élément', 'Détail'],
    ['Chiffres clés du parcours', f('nombre d\'années d\'activité en prévention, nombre de sessions animées, nombre d\'entreprises accompagnées').t],
    ['Habilitation INRS', E.inrs + `, valable jusqu'au ${E.inrsFin}`],
    ['Certification Qualiopi', `${E.qualiopi} — ${E.qualiopiAudit}`],
    ['Carte professionnelle CNAPS', E.cnaps],
    ['Référentiels animés', 'Sauvetage secourisme du travail, maintien et actualisation des compétences, PRAP IBC, incendie et évacuation'],
    ['Cadre d\'exercice', E.couveuse],
    ['Domiciliation personnelle', f('commune de domicile — détermine la compétence territoriale').t],
    ['Le dossier de demande', 'Pièce 1, même incomplète : elle sert de fil conducteur à l\'entretien'],
  ], { widths: [30, 70] }));

  ch.push(H2('2.2. Trois principes de conduite'));
  ch.push(LI('Se présenter comme un professionnel qui prépare un dossier, pas comme un candidat qui demande une faveur. L\'administration renseigne volontiers sur la procédure.'));
  ch.push(LI('Parler prévention, pas secourisme. Chaque fois que la conversation glisse vers la formation aux premiers secours, ramener sur l\'évaluation des risques et les plans d\'action.'));
  ch.push(LI('Noter les mots exacts employés par l\'interlocuteur, en particulier sur les pièces attendues. Ce sont eux qui serviront à rédiger le dossier.'));

  ch.push(H2('2.3. Ouverture de l\'appel'));
  ch.push(box([
    'Bonjour, Damien LEMORT, je suis formateur en santé et sécurité au travail à Strasbourg, au sein d\'ANDRAGOPS Académie.',
    'Je prépare une demande d\'enregistrement comme intervenant en prévention des risques professionnels, à titre de personne physique, au titre de l\'expérience professionnelle. Avant de déposer, je souhaiterais vérifier deux ou trois points avec vous pour ne pas vous envoyer un dossier incomplet.',
    'Est-ce que vous êtes la bonne personne, ou faut-il que je m\'adresse à quelqu\'un d\'autre au pôle politique du travail ?',
  ], { titre: 'À dire', ton: 'or' }));
  ch.push(spacer());
  ch.push(P('Si l\'interlocuteur n\'est pas compétent, demander le nom, la fonction et la ligne directe de la personne à joindre, puis noter ces informations avant de raccrocher.', gris));

  // 3. Les cinq questions
  ch.push(H1('3. Les cinq points à faire trancher', { pageBreakBefore: true }));
  ch.push(P('Poser les questions dans cet ordre. La première est la seule qui soit véritablement bloquante : si la réponse est nettement défavorable, les suivantes perdent leur objet et il faut basculer sur la stratégie de repli exposée en section 5.'));
  ch.push(spacer());

  ch.push(...question(1, 'Recevabilité du profil au titre de l\'expérience',
    [
      'Mon parcours ne comporte pas de diplôme en santé et sécurité au travail. Je me présenterais donc au titre des cinq années d\'expérience en prévention des risques professionnels.',
      'Concrètement, mon activité couvre l\'animation du référentiel PRAP de l\'INRS, donc l\'analyse des situations de travail et la recherche de pistes d\'amélioration ; le sauvetage secourisme du travail, avec une habilitation de l\'INRS ; la formation incendie et l\'organisation des exercices d\'évacuation ; et un parcours militaire de planification, de conduite et d\'évaluation d\'exercices, avec de l\'analyse de risques.',
      'Est-ce que ce type de parcours entre dans ce que vous considérez comme de la prévention des risques professionnels, ou est-ce qu\'il est vu comme relevant surtout de la formation et du secours ?',
    ],
    'Une appréciation franche. Il faut entendre soit que le profil est de ceux qui passent, soit qu\'il manque quelque chose de précis. Une réponse purement procédurale du type « déposez, on instruira » n\'est pas suffisante : il faut insister une fois.',
    [
      'Est-ce que vous avez déjà enregistré des formateurs sur ce fondement en Grand Est ?',
      'Qu\'est-ce qui, dans un dossier comme le mien, fait généralement la différence entre un accord et un refus ?',
      'Est-ce que le fait d\'animer des référentiels de l\'INRS est retenu comme une pratique de prévention, ou seulement comme de la formation ?',
    ]));

  ch.push(...question(2, 'Justificatifs d\'expérience attendus',
    [
      'Sur les cinq années d\'expérience, quels justificatifs attendez-vous exactement ?',
      'Je peux produire des certificats de travail, des attestations d\'employeur, des attestations signées par les entreprises clientes, les conventions de formation, les référentiels animés et un récapitulatif chiffré des sessions.',
      'Est-ce qu\'il y a des pièces que vous considérez comme indispensables, et d\'autres qui ne servent à rien ?',
    ],
    'La liste réelle des pièces, avec la hiérarchie entre elles. C\'est ce qui permet de corriger le bordereau et de ne pas perdre de temps à collecter des documents inutiles.',
    [
      'Une attestation signée par un client a-t-elle la même valeur qu\'un certificat de travail ?',
      'Attendez-vous un format particulier, ou une trame que vous fournissez ?',
      'Le récapitulatif chiffré des actions animées est-il utile à l\'instruction ?',
    ]));

  ch.push(...question(3, 'Exercice sous convention d\'appui et domiciliation',
    [
      'Ma situation juridique est particulière : j\'exerce actuellement sous convention d\'appui au projet d\'entreprise, dans une couveuse strasbourgeoise. Je n\'ai donc pas encore de société à moi, et le numéro sous lequel je facture est celui de la couveuse.',
      'Dans ce cas, est-ce que je peux m\'enregistrer en personne physique ? Et quelle adresse retenez-vous : mon domicile personnel, ou l\'adresse professionnelle ?',
    ],
    'La confirmation que l\'enregistrement en personne physique est ouvert dans cette configuration, et l\'adresse à retenir pour la compétence territoriale.',
    [
      'Faut-il joindre une attestation de la couveuse ?',
      'Si je crée une société ensuite, faut-il un nouvel enregistrement au nom de la société, ou l\'enregistrement personnel suffit-il ?',
      'La compétence territoriale se détermine bien sur le domicile du demandeur ?',
    ]));

  ch.push(...question(4, 'Domaines et spécialités à porter sur le récépissé',
    [
      'Sur les domaines et les spécialités, je pensais demander le domaine technique et le domaine organisationnel, avec quatre spécialités : sécurité au travail, organisation du travail, gestion de crise, et risques liés à l\'activité physique.',
      'Est-ce que ce périmètre vous paraît cohérent avec le parcours que je viens de décrire, ou trop large ?',
    ],
    'Un cadrage du périmètre. Une spécialité mal soutenue peut fragiliser le dossier entier ; à l\'inverse, un périmètre trop étroit limite les missions ensuite.',
    [
      'La gestion de crise est-elle bien retenue comme une spécialité en Grand Est ?',
      'Le périmètre du récépissé peut-il être élargi en cours de validité, ou seulement au renouvellement ?',
      'Faut-il un justificatif distinct par spécialité demandée ?',
    ]));

  ch.push(...question(5, 'Délai d\'instruction et modalités de dépôt',
    [
      'Dernier point, plus pratique : par quel canal faut-il déposer, et sur quel délai d\'instruction puis-je compter en ce moment ?',
      'Y a-t-il une adresse ou un service précis à indiquer sur l\'envoi ?',
    ],
    'Le canal de dépôt exact, l\'adresse du service, et un ordre de grandeur du délai. Le délai commande le calendrier commercial : il détermine à partir de quand la prospection peut démarrer.',
    [
      'Le dépôt se fait-il par téléservice, par courriel ou par voie postale ?',
      'Recevrai-je un accusé de réception, et sous quelle forme intervient le récépissé ?',
      'Que se passe-t-il en cas de dossier incomplet : rejet ou demande de complément ?',
    ]));

  // 4. Questions complémentaires
  ch.push(H1('4. Si l\'échange est ouvert, quatre questions de plus', { pageBreakBefore: true }));
  ch.push(P('Ces questions ne sont pas indispensables au dépôt, mais elles ont une valeur directe pour la suite du projet.'));
  ch.push(tbl([
    ['Question', 'Pourquoi elle est utile'],
    ['Un décret du 29 juillet 2025 relatif à l\'enregistrement des intervenants en prévention des risques professionnels a-t-il modifié les conditions d\'enregistrement ?',
      'Ce texte a été repéré sans pouvoir être lu. S\'il touche aux conditions de qualification, il change la construction du dossier.'],
    ['La note régionale sur les intervenants enregistrés en Grand Est a-t-elle été actualisée depuis 2023 ?',
      'Les statistiques de concurrence utilisées dans le projet datent de 2023. Une version récente affinerait l\'analyse du marché.'],
    ['La journée de professionnalisation des intervenants organisée avec la Carsat est-elle reconduite, et comment y participer ?',
      'C\'est une porte d\'entrée dans le réseau régional et auprès d\'un prescripteur qui finance des missions.'],
    ['À qui m\'adresser ensuite si j\'ai une question sur mon dossier en cours d\'instruction ?',
      'Disposer d\'un contact nommé évite de repasser par l\'accueil à chaque relance.'],
  ], { widths: [52, 48] }));

  // 5. Arbre de décision
  ch.push(H1('5. Que faire selon la réponse obtenue', { pageBreakBefore: true }));
  ch.push(tbl([
    ['Réponse sur la question 1', 'Lecture', 'Décision immédiate'],
    [{ t: 'Favorable\nLe profil correspond à ce qui est enregistré en Grand Est', color: C.vert, bold: true },
      'Le feu vert du paragraphe 8 est obtenu.',
      'Compléter le dossier avec les pièces indiquées, déposer, et lancer la production commerciale. Le calendrier de prospection se cale sur le délai d\'instruction annoncé.'],
    [{ t: 'Réservée\nCela peut passer, mais il faut étoffer', color: C.or, bold: true },
      'Le dossier est recevable mais fragile sur un point identifié.',
      'Traiter le point signalé avant de déposer : attestations complémentaires, récapitulatif chiffré, resserrement des spécialités. Ne rien diffuser de commercial dans l\'intervalle.'],
    [{ t: 'Défavorable\nL\'expérience relève de la formation, pas de la prévention', color: C.rouge, bold: true },
      'La voie de l\'expérience est fermée pour ce profil en l\'état.',
      'Basculer sur la parade : obtenir un titre de niveau bac+2 en santé et sécurité au travail pour passer par la voie du diplôme. Instruire le financement. Le projet est décalé, pas abandonné.'],
  ], { widths: [26, 28, 46] }));
  ch.push(spacer(), box([
    'Dans les trois cas, la règle du paragraphe 8 du cadrage projet reste opposable : aucun support commercial n\'est diffusé avant l\'obtention du récépissé d\'enregistrement.',
    'Une réponse téléphonique favorable autorise à préparer, pas à vendre.',
  ], { titre: 'Règle à ne pas contourner', ton: 'alerte' }));

  // 6. Courriel de confirmation
  ch.push(H1('6. Courriel de confirmation, à envoyer le jour même'));
  ch.push(P('Un appel ne laisse pas de trace. Ce courriel fixe par écrit ce qui a été dit, permet à l\'interlocuteur de corriger, et sert de référence si l\'instruction est confiée à un autre agent.', gris));
  ch.push(spacer());
  ch.push(box([
    P([B('Objet : '), N('Demande d\'enregistrement IPRP — synthèse de notre échange téléphonique du '), F('date')]),
    P([N('Madame, Monsieur,')]),
    P([N('Je vous remercie pour le temps que vous m\'avez accordé ce jour. Je me permets de récapituler les points que j\'ai notés, afin de m\'assurer que je les ai bien compris.')]),
    P([N('1. Sur la recevabilité de mon parcours au titre de l\'expérience professionnelle : '), F('reprendre la réponse obtenue')]),
    P([N('2. Sur les justificatifs attendus : '), F('reprendre la liste indiquée')]),
    P([N('3. Sur l\'enregistrement en personne physique dans le cadre d\'une convention d\'appui au projet d\'entreprise : '), F('reprendre la réponse')]),
    P([N('4. Sur les domaines et spécialités : '), F('reprendre la réponse')]),
    P([N('5. Sur les modalités de dépôt et le délai d\'instruction : '), F('reprendre la réponse')]),
    P([N('Si l\'un de ces points est inexact, je vous serais reconnaissant de me le signaler. Je déposerai mon dossier complet dans les meilleurs délais.')]),
    P([N('Je vous prie d\'agréer, Madame, Monsieur, l\'expression de ma considération distinguée.')]),
    P([N(`${E.gerant} — ${E.raison} — ${E.tel} — ${E.mail}`, { size: H.SZ.petit })]),
  ], { ton: 'or', fill: C.blanc }));

  // 7. Fiche de notes
  ch.push(H1('7. Fiche de prise de notes', { pageBreakBefore: true }));
  ch.push(tbl([
    [{ t: 'Date et heure de l\'appel', bold: true, color: C.navy, fill: C.bleuClair }, f().t],
    [{ t: 'Nom et fonction de l\'interlocuteur', bold: true, color: C.navy, fill: C.bleuClair }, f().t],
    [{ t: 'Ligne directe ou courriel', bold: true, color: C.navy, fill: C.bleuClair }, f().t],
    [{ t: 'Service exact', bold: true, color: C.navy, fill: C.bleuClair }, f().t],
    [{ t: 'Adresse de dépôt confirmée', bold: true, color: C.navy, fill: C.bleuClair }, f().t],
    [{ t: 'Délai d\'instruction annoncé', bold: true, color: C.navy, fill: C.bleuClair }, f().t],
  ], { widths: [34, 66], header: false, zebra: false }));
  ch.push(spacer());
  ch.push(H3('Verbatim des réponses'));
  ch.push(notes(14));
  ch.push(spacer());
  ch.push(H3('Décision prise à l\'issue de l\'appel'));
  ch.push(notes(4));

  // 8. À éviter
  ch.push(H1('8. Ce qu\'il ne faut pas faire pendant l\'appel'));
  ch.push(LI('Annoncer une offre commerciale déjà construite. L\'appel porte sur une qualification personnelle, pas sur un projet de prestation.'));
  ch.push(LI('Présenter le parcours en commençant par le secourisme. C\'est le point qui fait douter, pas celui qui convainc.'));
  ch.push(LI('Demander plus de spécialités que le dossier ne peut soutenir, dans l\'idée de se laisser de la marge.'));
  ch.push(LI('Traiter une réponse orale comme une décision. Seul le récépissé fait foi.'));
  ch.push(LI('Raccrocher sans avoir le nom de l\'interlocuteur et un moyen de le rejoindre.'));

  return writeDoc({ file: `${OUT}/05-Trame-appel-DREETS-Grand-Est.docx`, sujet: 'Trame d\'appel DREETS Grand Est', children: ch });
}

build().catch((e) => { console.error('ECHEC', e); process.exit(1); });
