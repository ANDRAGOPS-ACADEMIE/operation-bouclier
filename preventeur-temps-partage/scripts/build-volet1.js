/**
 * build-volet1.js — Volet 1 : dossier d'enregistrement IPRP (CLAUDE.md §9 livrable 1).
 * Produit 4 pièces : dossier de demande, CV orienté prévention,
 * déclaration d'intérêts, bordereau des pièces et trames d'attestation.
 */
const H = require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/helpers');
const { P, LI, H1, H2, H3, B, N, tbl, box, spacer, pageBreak, cover, writeDoc, C, AlignmentType } = H;
const { E, DATE_DOC, DATE_RECH, F, f, MENTION_VERIF, DEONTO } = require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/data');

const OUT = '/home/user/operation-bouclier/preventeur-temps-partage';
const sign = (qui) => [
  spacer(2),
  tbl([
    [{ t: 'Fait à', bold: true, color: C.navy, fill: C.bleuClair }, f('lieu'),
     { t: 'Le', bold: true, color: C.navy, fill: C.bleuClair }, f('date')],
    [{ t: 'Signature', bold: true, color: C.navy, fill: C.bleuClair }, { t: `${qui}\n\n\n`, span: 3 }],
  ], { widths: [18, 32, 12, 38], header: false, zebra: false }),
];

// =====================================================================
// PIÈCE 1 — Dossier de demande d'enregistrement
// =====================================================================
async function piece1() {
  const ch = [];
  ch.push(...cover({
    titre: 'Demande d\'enregistrement en qualité d\'intervenant en prévention des risques professionnels',
    sousTitre: 'Personne physique — voie de l\'expérience professionnelle — article D.4644-6 du Code du travail',
    statut: {
      titre: 'Document de travail — ne pas déposer en l\'état',
      ton: 'alerte',
      texte: [
        'Ce dossier est une trame. Tous les champs signalés en rouge doivent être complétés par le demandeur.',
        'Le dépôt reste subordonné à l\'entretien de pré-qualification avec la DREETS Grand Est, prévu par la trame d\'appel jointe au dossier.',
        `Les références juridiques citées proviennent de la recherche interne du ${DATE_RECH} et n'ont pas pu être revérifiées le ${DATE_DOC}.`,
      ],
    },
    meta: [
      ['Demandeur', `${E.gerant}, personne physique`],
      ['Domiciliation du demandeur', '[ à compléter : adresse personnelle — détermine l\'autorité compétente ]'],
      ['Autorité saisie', 'DREETS Grand Est — pôle politique du travail'],
      ['Voie de qualification invoquée', 'Expérience professionnelle d\'au moins cinq ans en prévention des risques professionnels'],
      ['Structure d\'exercice', `${E.raison} — ${E.couveuse}`],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
    mention: 'ANDRAGOPS Académie · Dossier d\'enregistrement IPRP · Document interne',
  }));

  // --- 1. Objet
  ch.push(pageBreak(), H1('1. Objet de la demande'));
  ch.push(P('La présente demande porte sur l\'enregistrement de Damien LEMORT, en qualité de personne physique, comme intervenant en prévention des risques professionnels. Elle est déposée auprès de la direction régionale de l\'économie, de l\'emploi, du travail et des solidarités du Grand Est, au titre de l\'article D.4644-6 du Code du travail.'));
  ch.push(P('Le choix de la personne physique est délibéré. ANDRAGOPS Académie exerce actuellement sous convention d\'appui au projet d\'entreprise, portée par la couveuse CRÉACITÉ : la structure ne dispose donc pas encore de personnalité juridique propre. Or, pour une personne morale, les justificatifs de qualification doivent être produits pour chacune des personnes physiques à qui l\'organisme confie des missions d\'intervenant. L\'enregistrement à titre personnel lève cette difficulté, suit la personne, et pourra être complété par un enregistrement de la personne morale après création de la société.'));
  ch.push(spacer(), MENTION_VERIF());

  ch.push(H2('1.1. Voie de qualification retenue'));
  ch.push(P('L\'article D.4644-6 subordonne l\'enregistrement à l\'une des conditions de qualification suivantes. Le demandeur se présente au titre de la quatrième.'));
  ch.push(tbl([
    ['Voie', 'Condition de qualification', 'Retenue'],
    ['A', 'Diplôme d\'ingénieur', { t: 'Non', align: AlignmentType.CENTER }],
    ['B', 'Diplôme sanctionnant au moins deux ans d\'études supérieures dans les domaines de la santé, de la sécurité ou de l\'organisation du travail', { t: 'Non', align: AlignmentType.CENTER }],
    ['C', 'Diplôme sanctionnant au moins trois ans d\'études supérieures dans un domaine scientifique, ou en sciences humaines et sociales liées au travail', { t: 'Non', align: AlignmentType.CENTER }],
    ['D', 'Expérience professionnelle d\'au moins cinq ans dans le domaine de la prévention des risques professionnels',
      { t: 'OUI', bold: true, color: C.vert, align: AlignmentType.CENTER }],
  ], { widths: [8, 74, 18] }));
  ch.push(spacer(), box([
    'La voie de l\'expérience est la moins fréquente. Sur les enregistrements prononcés en Grand Est en 2023, la note régionale de la DREETS recensait vingt-cinq dossiers au titre du diplôme contre neuf au titre de l\'expérience.',
    'La DRIEETS Île-de-France signale par ailleurs que ces conditions sont nécessaires mais pas nécessairement suffisantes : l\'administration apprécie aussi la réalité des compétences au regard de l\'article L.4644-1.',
    'Conséquence pratique : le dossier ne doit pas se contenter d\'aligner des durées. Il doit démontrer, pièce par pièce, que l\'activité exercée relève de la prévention des risques professionnels.',
  ], { titre: 'Point de vigilance — la voie D est la plus examinée', ton: 'alerte' }));

  // --- 2. Identification
  ch.push(H1('2. Identification du demandeur', { pageBreakBefore: true }));
  ch.push(tbl([
    [{ t: 'Nom et prénom', bold: true, color: C.navy, fill: C.bleuClair }, 'LEMORT Damien'],
    [{ t: 'Date et lieu de naissance', bold: true, color: C.navy, fill: C.bleuClair }, f('date et lieu de naissance')],
    [{ t: 'Nationalité', bold: true, color: C.navy, fill: C.bleuClair }, f('nationalité')],
    [{ t: 'Adresse personnelle', bold: true, color: C.navy, fill: C.bleuClair }, f('adresse complète du domicile')],
    [{ t: 'Téléphone', bold: true, color: C.navy, fill: C.bleuClair }, E.tel],
    [{ t: 'Courriel', bold: true, color: C.navy, fill: C.bleuClair }, E.mail],
    [{ t: 'Structure d\'exercice', bold: true, color: C.navy, fill: C.bleuClair }, `${E.raison}, ${E.adresse}`],
    [{ t: 'Cadre juridique d\'exercice', bold: true, color: C.navy, fill: C.bleuClair }, E.couveuse],
    [{ t: 'SIRET de rattachement', bold: true, color: C.navy, fill: C.bleuClair }, `${E.siret} (structure porteuse)`],
    [{ t: 'Numéro de déclaration d\'activité', bold: true, color: C.navy, fill: C.bleuClair }, `${E.nda} (via la structure porteuse)`],
    [{ t: 'Code NAF', bold: true, color: C.navy, fill: C.bleuClair }, E.naf],
  ], { widths: [34, 66], header: false, zebra: false }));
  ch.push(spacer(), box([
    'La demande se dépose auprès de la DREETS du domicile du demandeur, et non du lieu d\'exercice de l\'activité.',
    'Si le domicile personnel de Damien LEMORT n\'est pas situé en région Grand Est, l\'autorité compétente change et le dossier doit être redirigé. Ce point est à vérifier avant la mise sous pli.',
  ], { titre: 'Autorité compétente — à vérifier avant dépôt', ton: 'alerte' }));
  ch.push(spacer(), box([
    'Le statut sous convention d\'appui au projet d\'entreprise doit être exposé sans ambiguïté à l\'administration : le demandeur exerce une activité économique accompagnée, sous le numéro de la couveuse.',
    'Deux points doivent être réglés avec CRÉACITÉ avant le dépôt : le conseil en prévention entre-t-il dans le périmètre de la convention, et la responsabilité civile professionnelle couvre-t-elle une mission d\'intervenant en prévention des risques professionnels.',
  ], { titre: 'Recommandation ANDRAGOPS — clarifier le portage', ton: 'info' }));

  // --- 3. Domaines et spécialités
  ch.push(H1('3. Domaines et spécialités demandés', { pageBreakBefore: true }));
  ch.push(P('La circulaire de la direction générale du travail n° 13 du 9 novembre 2012 prévoit que le demandeur précise les domaines et les spécialités au titre desquels il souhaite être enregistré. Le choix définitif est arrêté par l\'administration au vu du dossier et figure sur le récépissé.'));
  ch.push(H2('3.1. Domaines'));
  ch.push(tbl([
    ['Domaine', 'Demandé', 'Justification'],
    ['Technique', { t: 'Oui', bold: true, color: C.vert, align: AlignmentType.CENTER },
      'Évaluation des risques liés à l\'activité physique, au risque incendie, aux moyens de secours et aux situations de malveillance. Animation de référentiels techniques de l\'INRS.'],
    ['Organisationnel', { t: 'Oui', bold: true, color: C.vert, align: AlignmentType.CENTER },
      'Construction et suivi de plans d\'action, organisation des exercices, préparation des contrôles, articulation avec les instances de représentation du personnel.'],
  ], { widths: [22, 14, 64] }));

  ch.push(H2('3.2. Spécialités proposées'));
  ch.push(P('Les spécialités ci-dessous sont proposées à l\'administration. Elles correspondent à des compétences déjà exercées et documentées, et non à un périmètre d\'intention.'));
  ch.push(tbl([
    ['Spécialité proposée', 'Fondement dans le parcours', 'Justificatif disponible'],
    ['Sécurité au travail', 'Animation des référentiels de secours et de prévention, analyse des accidents et des presqu\'accidents, tenue des registres.',
      `Habilitation INRS ${E.inrs}`],
    ['Organisation du travail', 'Construction de plans d\'action de prévention, suivi de calendriers réglementaires, préparation des contrôles.',
      'Attestations de mission à obtenir des clients'],
    ['Risques liés à l\'activité physique', 'Animation du référentiel PRAP IBC de l\'INRS : analyse des situations de travail et recherche de pistes d\'amélioration.',
      'Attestation de formateur PRAP, référentiel animé'],
    ['Gestion de crise', 'Conception, conduite et évaluation d\'exercices. Spécialité recensée parmi celles des intervenants enregistrés en Grand Est.',
      'Scénarios d\'exercice, comptes rendus'],
  ], { widths: [24, 46, 30] }));
  ch.push(spacer(), box([
    'Ne pas demander un périmètre plus large que ce que les pièces permettent de soutenir. Une spécialité revendiquée sans justificatif fragilise l\'ensemble du dossier, alors que le récépissé peut être élargi ultérieurement.',
    'La spécialité « gestion de crise » présente un intérêt propre : elle recoupe le projet Territoire Prêt et ouvre un second marché sans dossier supplémentaire.',
  ], { titre: 'Recommandation ANDRAGOPS — tenir un périmètre défendable', ton: 'info' }));

  // --- 4. Argumentaire voie D
  ch.push(H1('4. Argumentaire au titre de l\'expérience professionnelle', { pageBreakBefore: true }));
  ch.push(box([
    'C\'est la section décisive du dossier. Elle doit établir que l\'expérience invoquée relève de la prévention des risques professionnels, et pas seulement du secours à la personne.',
    'Formuler chaque activité par son effet en amont du dommage : identifier un danger, évaluer une exposition, proposer une mesure, en vérifier la mise en œuvre. Une formulation centrée sur la réponse à l\'accident affaiblit le dossier.',
  ], { titre: 'Consigne de rédaction — prévention et non secours', ton: 'alerte' }));

  ch.push(H2('4.1. Blocs d\'expérience'));
  ch.push(P('Un bloc par période d\'activité. Les blocs doivent couvrir au moins cinq années, sans exiger la continuité sur un même poste.'));
  for (let i = 1; i <= 4; i++) {
    ch.push(H3(`Bloc d'expérience n° ${i}`));
    ch.push(tbl([
      [{ t: 'Période', bold: true, color: C.navy, fill: C.bleuClair }, f('du mois année au mois année'),
       { t: 'Durée retenue', bold: true, color: C.navy, fill: C.bleuClair }, f('en années et mois')],
      [{ t: 'Fonction exercée', bold: true, color: C.navy, fill: C.bleuClair }, { t: f('intitulé exact de la fonction').t, color: C.rouge, bold: true, span: 3 }],
      [{ t: 'Employeur ou donneur d\'ordre', bold: true, color: C.navy, fill: C.bleuClair }, { t: f('raison sociale et lieu').t, color: C.rouge, bold: true, span: 3 }],
      [{ t: 'Activités relevant de la prévention', bold: true, color: C.navy, fill: C.bleuClair }, { t: f('décrire les actes : évaluation des risques, plan d\'action, analyse d\'accident, exercice, audit — quantifier').t, color: C.rouge, bold: true, span: 3 }],
      [{ t: 'Volume et public', bold: true, color: C.navy, fill: C.bleuClair }, { t: f('nombre de sessions, de stagiaires, d\'entreprises, effectifs concernés').t, color: C.rouge, bold: true, span: 3 }],
      [{ t: 'Justificatif produit', bold: true, color: C.navy, fill: C.bleuClair }, { t: f('certificat de travail, attestation d\'employeur, attestation de client, convention').t, color: C.rouge, bold: true, span: 3 }],
    ], { widths: [26, 32, 16, 26], header: false, zebra: false }));
    ch.push(spacer());
  }

  ch.push(H2('4.2. Grille de correspondance — ce que le parcours démontre', { before: 200 }));
  ch.push(P('Cette grille est destinée à l\'instructeur. Elle relie chaque élément vérifiable du parcours à la compétence de prévention qu\'il atteste.'));
  ch.push(tbl([
    ['Élément du parcours', 'Compétence de prévention démontrée', 'Pièce'],
    ['Formateur PRAP IBC, référentiel INRS',
      'Analyse des situations de travail réelles, identification des déterminants de l\'activité physique, formulation de pistes d\'amélioration avec l\'encadrement. Le référentiel porte littéralement sur la prévention des risques.',
      'Attestation de formateur, référentiel'],
    [`Habilitation INRS de l'organisme ${E.inrs}, valable jusqu'au ${E.inrsFin}`,
      'Maîtrise d\'un référentiel national de prévention et de son volet remontée d\'information vers l\'employeur. Habilitation délivrée après contrôle du dispositif pédagogique.',
      'Décision d\'habilitation'],
    ['Formations incendie et évacuation',
      'Évaluation du risque incendie, dimensionnement des moyens, organisation et évaluation des exercices d\'évacuation, exploitation des écarts constatés.',
      'Conventions, scénarios, comptes rendus'],
    ['Sûreté et SEOD, carte professionnelle CNAPS ' + E.cnaps,
      'Analyse de la menace et du risque de malveillance, mesures organisationnelles de réduction du risque.',
      'Carte professionnelle'],
    ['Parcours militaire',
      'Planification, conduite et évaluation d\'exercices ; analyse de risques appliquée à des situations dégradées ; retour d\'expérience formalisé.',
      'État signalétique des services, attestations'],
    ['Gestion de crise',
      'Construction de scénarios, conduite d\'exercices, évaluation et plan d\'amélioration. Spécialité recensée chez les intervenants enregistrés en Grand Est.',
      'Scénarios, comptes rendus d\'exercice'],
    [`Certification Qualiopi ${E.qualiopi}`,
      'Aptitude à documenter et à tracer une prestation, à conduire une évaluation et à traiter les écarts. ' + E.qualiopiAudit + '.',
      'Certificat'],
  ], { widths: [26, 52, 22] }));
  ch.push(spacer(), box([
    'Si l\'entretien de pré-qualification avec la DREETS laisse un doute sur la recevabilité de la voie D, la parade est identifiée : obtenir un titre de niveau bac+2 en santé et sécurité au travail, ce qui fait basculer le dossier sur la voie B, mieux balisée.',
    'Le financement de ce titre reste à instruire : opérateur de compétences, plan de développement des compétences, dispositifs de reconversion des militaires.',
  ], { titre: 'Parade en cas de doute sur la recevabilité', ton: 'info' }));

  // --- 5. Engagements
  ch.push(H1('5. Engagements du demandeur', { pageBreakBefore: true }));
  ch.push(P('Le demandeur déclare exercer ses missions dans le respect des principes suivants.'));
  ch.push(LI('N\'intervenir qu\'en l\'absence d\'intérêt personnel, direct ou indirect, susceptible d\'influencer son jugement.'));
  ch.push(LI('Déposer une déclaration d\'intérêts et l\'actualiser à chaque modification substantielle.'));
  ch.push(LI('Tenir un rapport d\'activité permettant de rendre compte des missions conduites.'));
  ch.push(spacer());
  ch.push(H2('5.1. Règles internes complémentaires'));
  ch.push(P('L\'activité de conseil en prévention et l\'activité de formation professionnelle sont exercées par la même structure. La réglementation ne l\'interdit pas, mais la situation crée une apparence de conflit d\'intérêts lorsqu\'une préconisation porte sur une action que le prestataire vend par ailleurs. Les règles suivantes s\'appliquent donc sans exception.'));
  DEONTO.forEach((r) => ch.push(LI(r)));

  // --- 6. Pièces
  ch.push(H1('6. Pièces jointes'));
  ch.push(P('Le détail des pièces, leur base et leur état d\'avancement figurent au bordereau joint, pièce 4 du dossier.'));

  // --- 7. Réserves
  ch.push(H1('7. Points à confirmer avant dépôt'));
  ch.push(P('Ces points ne peuvent pas être arrêtés depuis le poste de production. Ils doivent être tranchés avant la mise sous pli.'));
  ch.push(tbl([
    ['Point', 'Auprès de qui', 'Pourquoi c\'est bloquant'],
    ['Rédaction en vigueur de l\'article D.4644-6', 'Légifrance',
      'Un décret du 29 juillet 2025 relatif à l\'enregistrement des intervenants en prévention des risques professionnels a été repéré sans pouvoir être lu. Son effet éventuel sur les conditions de qualification doit être vérifié.'],
    ['Modèle officiel de la déclaration d\'intérêts', 'Légifrance, arrêté du 2 octobre 2023',
      'Le modèle annexé à l\'arrêté doit être utilisé de préférence à toute trame reconstituée. Sa vigueur au jour du dépôt doit être vérifiée.'],
    ['Modalités de dépôt et pièces exigées', 'DREETS Grand Est',
      'La plateforme de dépôt, la liste exacte des pièces et le délai d\'instruction n\'ont pas pu être confirmés.'],
    ['Adresse et service destinataire', 'DREETS Grand Est',
      'Une adresse erronée retarde l\'instruction. À faire confirmer lors de l\'appel de pré-qualification.'],
    ['Recevabilité de la voie D pour ce profil', 'DREETS Grand Est',
      'C\'est l\'objet même de l\'appel de pré-qualification. Conditionne le dépôt.'],
    ['Périmètre de la convention d\'appui et responsabilité civile professionnelle', 'CRÉACITÉ',
      'Le conseil en prévention doit être couvert par le portage et par l\'assurance.'],
  ], { widths: [26, 22, 52] }));

  ch.push(...sign(E.gerant));
  return writeDoc({ file: `${OUT}/01-Dossier-enregistrement-IPRP.docx`, sujet: 'Dossier d\'enregistrement IPRP', children: ch });
}

// =====================================================================
// PIÈCE 2 — CV orienté prévention
// =====================================================================
async function piece2() {
  const ch = [];
  const gris = { color: C.gris, italics: true, size: H.SZ.petit };

  ch.push(new (require('docx').Paragraph)({
    children: [new (require('docx').TextRun)({ text: 'DAMIEN LEMORT', bold: true, font: 'Calibri', size: 44, color: C.navy })],
    spacing: { after: 40 },
  }));
  ch.push(P([N('Intervenant en prévention des risques professionnels — formateur en santé et sécurité au travail', { color: C.bleu, size: 26, bold: true })], { after: 120 }));
  ch.push(P([N(`${E.adresse} · ${E.tel} · ${E.mail}`, { size: H.SZ.petit, color: C.gris })], { after: 200 }));
  ch.push(tbl([[
    { t: 'Habilitation INRS SST\n' + E.inrs, fill: C.bleuClair, color: C.navy, bold: true, align: AlignmentType.CENTER },
    { t: 'Certification Qualiopi\n' + E.qualiopi, fill: C.bleuClair, color: C.navy, bold: true, align: AlignmentType.CENTER },
    { t: 'Carte professionnelle CNAPS\n' + E.cnaps, fill: C.bleuClair, color: C.navy, bold: true, align: AlignmentType.CENTER },
  ]], { widths: [33, 33, 34], header: false, zebra: false, fontSize: H.SZ.mini }));

  ch.push(H1('Positionnement'));
  ch.push(P('Formateur et préventeur de terrain, spécialisé dans l\'évaluation des risques professionnels et la construction de plans d\'action dans les entreprises de vingt à cent cinquante salariés. Intervention sur les risques liés à l\'activité physique, le risque incendie, l\'organisation des secours et la préparation aux situations de crise. Habitué aux structures sans service dédié à la santé et à la sécurité, où la fonction de prévention doit être installée avant d\'être animée.'));

  ch.push(H1('Domaines de compétence en prévention'));
  ch.push(tbl([
    ['Domaine', 'Contenu de l\'intervention'],
    ['Évaluation des risques', 'Conduite de l\'évaluation par unité de travail, transcription dans le document unique, hiérarchisation, construction et suivi du plan d\'action.'],
    ['Risques liés à l\'activité physique', 'Analyse des situations de travail selon le référentiel PRAP de l\'INRS, recherche de pistes d\'amélioration avec l\'encadrement et les opérateurs.'],
    ['Analyse des événements', 'Analyse des accidents et des presqu\'accidents, arbre des causes, exploitation des écarts, suivi des mesures correctives.'],
    ['Risque incendie et évacuation', 'Évaluation du risque, organisation des moyens et des équipiers, conception, conduite et évaluation des exercices.'],
    ['Animation de la prévention', 'Causeries et quarts d\'heure sécurité, accueil sécurité, sensibilisation de l\'encadrement de proximité.'],
    ['Conformité et contrôles', 'Suivi du calendrier réglementaire, tenue des registres, préparation des contrôles de l\'inspection du travail et de la Carsat.'],
    ['Gestion de crise', 'Construction de scénarios, conduite et évaluation d\'exercices, retour d\'expérience formalisé.'],
  ], { widths: [30, 70] }));

  ch.push(H1('Habilitations, titres et certifications'));
  ch.push(tbl([
    ['Intitulé', 'Référence', 'Validité'],
    ['Habilitation INRS pour le dispositif de sauvetage secourisme du travail, au titre de l\'organisme', E.inrs, `Jusqu'au ${E.inrsFin}`],
    ['Certification Qualiopi au titre des actions de formation', E.qualiopi, E.qualiopiAudit],
    ['Carte professionnelle CNAPS', E.cnaps, f('échéance').t],
    ['Formateur PRAP IBC', f('référence du certificat').t, f('échéance').t],
    [f('autres titres : SSIAP, électricité, gestes et postures').t, f().t, f().t],
  ], { widths: [46, 30, 24] }));

  ch.push(H1('Expérience professionnelle', { pageBreakBefore: true }));
  ch.push(P('Rédiger chaque poste en trois lignes : le contexte, les actes de prévention réalisés, le résultat mesurable. Commencer chaque puce par un verbe d\'action de prévention — évaluer, analyser, concevoir, auditer, suivre — et non par un verbe de formation.', gris));
  for (let i = 1; i <= 4; i++) {
    ch.push(H3(`Poste n° ${i}`));
    ch.push(P([F('période — intitulé du poste — employeur — lieu')]));
    ch.push(LI([F('acte de prévention conduit, avec volume ou effectif concerné')]));
    ch.push(LI([F('acte de prévention conduit, avec résultat obtenu')]));
    ch.push(spacer());
  }

  ch.push(H1('Formation initiale et continue'));
  ch.push(tbl([
    ['Année', 'Intitulé', 'Organisme'],
    [f('année').t, f('intitulé exact du diplôme ou du titre').t, f('organisme').t],
    [f('année').t, f('intitulé').t, f('organisme').t],
    [f('année').t, f('intitulé').t, f('organisme').t],
  ], { widths: [14, 56, 30] }));

  ch.push(H1('Consignes de rédaction — à supprimer avant envoi'));
  ch.push(P('Ce curriculum vitae accompagne une demande d\'enregistrement au titre de l\'expérience professionnelle. Il n\'est pas lu comme un curriculum vitae de candidature : l\'instructeur y cherche la preuve d\'une activité de prévention sur au moins cinq ans.', gris));
  ch.push(LI('Faire apparaître les durées sans trou apparent. Un intervalle non expliqué invite à la question.', gris));
  ch.push(LI('Quantifier systématiquement : nombre de sessions, de stagiaires, d\'entreprises accompagnées, effectifs couverts.', gris));
  ch.push(LI('Éviter de réduire le parcours au secourisme. Le secours est une compétence de réponse ; l\'enregistrement porte sur la prévention.', gris));
  ch.push(LI('Nommer les référentiels animés. Un référentiel de l\'INRS cité par son nom vaut mieux qu\'une formule générale.', gris));
  ch.push(LI('Vérifier la cohérence stricte des dates avec les blocs d\'expérience du dossier de demande et avec la déclaration d\'intérêts.', gris));

  return writeDoc({ file: `${OUT}/02-CV-prevention-Damien-LEMORT.docx`, sujet: 'CV orienté prévention des risques professionnels', children: ch });
}

// =====================================================================
// PIÈCE 3 — Déclaration d'intérêts
// =====================================================================
async function piece3() {
  const ch = [];
  ch.push(...cover({
    titre: 'Déclaration d\'intérêts',
    sousTitre: 'Intervenant en prévention des risques professionnels — personne physique',
    statut: {
      titre: 'Trame reconstituée — le modèle officiel prime',
      ton: 'alerte',
      texte: [
        'L\'arrêté du 2 octobre 2023 fixe le modèle de la déclaration d\'intérêts prévue à l\'article D.4644-6 du Code du travail.',
        `Ce modèle officiel n'a pas pu être consulté le ${DATE_DOC} : l'accès à Légifrance était indisponible. La présente trame reprend la structure relevée lors de la recherche du ${DATE_RECH}, mais elle ne se substitue pas au formulaire annexé à l'arrêté.`,
        'Avant signature : télécharger le modèle en vigueur sur Légifrance, vérifier que l\'arrêté n\'a pas été modifié, et reporter les informations ci-dessous dans ce modèle.',
      ],
    },
    meta: [
      ['Déclarant', E.gerant],
      ['Qualité', 'Demandeur à l\'enregistrement comme intervenant en prévention des risques professionnels'],
      ['Période couverte', 'Les cinq années précédant la déclaration'],
      ['Date de la déclaration', f('date').t],
    ],
  }));

  ch.push(pageBreak(), H1('Rubrique 1 — Activités professionnelles des cinq dernières années'));
  ch.push(P('Déclarer les activités professionnelles rémunérées ou gratifiées exercées au cours des cinq années précédant la déclaration, en précisant leur description, leurs périodes et les employeurs successifs.'));
  ch.push(tbl([
    ['Période', 'Employeur ou organisme', 'Fonction et description de l\'activité', 'Rémunérée ou gratifiée'],
    [f('du — au').t, f('raison sociale').t, f('fonction et nature de l\'activité').t, f('préciser').t],
    [f('du — au').t, f('raison sociale').t, f('fonction et nature de l\'activité').t, f('préciser').t],
    [f('du — au').t, f('raison sociale').t, f('fonction et nature de l\'activité').t, f('préciser').t],
    [f('du — au').t, f('raison sociale').t, f('fonction et nature de l\'activité').t, f('préciser').t],
  ], { widths: [16, 24, 44, 16] }));
  ch.push(spacer(), box('Les périodes déclarées ici doivent coïncider exactement avec les blocs d\'expérience du dossier de demande et avec le curriculum vitae. Une divergence de dates entre les trois pièces est le premier motif de demande de complément.', { titre: 'Cohérence entre les pièces', ton: 'info' }));

  ch.push(H1('Rubrique 2 — Participations financières dans le capital d\'une société'));
  ch.push(P('Déclarer les participations détenues dans le capital d\'une société au cours des cinq dernières années, en précisant la dénomination et l\'évaluation de la participation.'));
  ch.push(tbl([
    ['Dénomination de la société', 'Nature des titres', 'Évaluation', 'Période de détention'],
    [f('dénomination, ou porter la mention « néant »').t, f('parts, actions').t, f('évaluation').t, f('du — au').t],
    [f('dénomination').t, f('parts, actions').t, f('évaluation').t, f('du — au').t],
  ], { widths: [38, 18, 20, 24] }));
  ch.push(spacer(), box([
    'Si aucune participation n\'est détenue, porter la mention « néant » plutôt que de laisser la rubrique vide.',
    'Les parts détenues dans la structure d\'exercice, le cas échéant, doivent être déclarées : la rubrique porte sur toutes les sociétés, pas seulement sur les entreprises clientes.',
  ], { titre: 'Précision de remplissage', ton: 'info' }));

  ch.push(H1('Rubrique 3 — Risque de conflit d\'intérêts'));
  ch.push(P('Déclarer toute information relative à un possible risque de conflit d\'intérêts.'));
  ch.push(P([F('exposer les situations identifiées, ou porter la mention « néant »')]));
  ch.push(spacer());
  ch.push(box([
    'Une situation propre à ANDRAGOPS mérite d\'être exposée d\'emblée plutôt que découverte : la même structure vend du conseil en prévention et des actions de formation. Une préconisation issue de la mission de conseil peut donc porter sur une prestation que le déclarant commercialise.',
    'La déclaration d\'intérêts vise l\'intérêt personnel du déclarant dans l\'entreprise cliente, en particulier la détention de parts, et non le fait d\'exercer par ailleurs une activité de formation. Cette lecture reste à faire confirmer par l\'administration.',
    'Les mesures internes suivantes sont opposables et peuvent être mentionnées : séparation du conseil et de la formation dans les rapports remis, rappel écrit de la liberté de choix du prestataire, interdiction de détenir des parts dans une entreprise cliente, actualisation de la déclaration à chaque changement substantiel.',
  ], { titre: 'Situation à exposer — conseil et formation dans la même structure', ton: 'alerte' }));

  ch.push(H1('Engagement du déclarant'));
  ch.push(P('Le déclarant s\'engage à n\'intervenir qu\'en l\'absence d\'intérêt personnel, direct ou indirect, susceptible d\'influencer son jugement dans l\'exercice de ses missions. Toute modification substantielle des éléments déclarés donnera lieu à une déclaration actualisée.'));
  ch.push(P('Le déclarant atteste sur l\'honneur l\'exactitude des informations portées ci-dessus.'));
  ch.push(...sign(E.gerant));

  return writeDoc({ file: `${OUT}/03-Declaration-interets-IPRP.docx`, sujet: 'Déclaration d\'intérêts IPRP', children: ch });
}

// =====================================================================
// PIÈCE 4 — Bordereau des pièces et trames d'attestation
// =====================================================================
async function piece4() {
  const ch = [];
  const O = { t: 'À fournir', align: AlignmentType.CENTER };
  const D = { t: 'Disponible', color: C.vert, bold: true, align: AlignmentType.CENTER };
  const R = { t: 'À obtenir', color: C.rouge, bold: true, align: AlignmentType.CENTER };

  ch.push(...cover({
    titre: 'Bordereau des pièces justificatives',
    sousTitre: 'Demande d\'enregistrement comme intervenant en prévention des risques professionnels',
    statut: {
      titre: 'Liste à confirmer auprès de la DREETS Grand Est',
      ton: 'alerte',
      texte: [
        'La liste exacte des pièces exigées n\'a pas pu être vérifiée sur le site de la DREETS Grand Est.',
        'Le bordereau ci-dessous constitue une base de travail construite sur la recherche interne. Il doit être confronté à la liste officielle lors de l\'appel de pré-qualification, puis corrigé.',
      ],
    },
    meta: [['Demandeur', E.gerant], ['Voie invoquée', 'Expérience professionnelle de cinq ans'], ['Date', DATE_DOC]],
  }));

  ch.push(pageBreak(), H1('1. Bordereau'));
  ch.push(tbl([
    ['Pièce', 'Objet', 'État'],
    ['Demande d\'enregistrement', 'Pièce 1 du dossier, complétée et signée', R],
    ['Pièce d\'identité en cours de validité', 'Identification du demandeur', O],
    ['Justificatif de domicile', 'Détermine la DREETS compétente', O],
    ['Curriculum vitae orienté prévention', 'Pièce 2 du dossier', R],
    ['Certificats de travail et attestations d\'employeur', 'Preuve des périodes d\'activité invoquées au titre de la voie D', R],
    ['Attestations de mission signées par les clients', 'Preuve de la nature des actes de prévention réalisés — trame en section 2', R],
    ['Récapitulatif quantifié des actions animées', 'Volume de sessions, de stagiaires et de référentiels — trame en section 3', R],
    ['Attestation de formateur PRAP IBC', 'Compétence en risques liés à l\'activité physique', O],
    [`Décision d'habilitation INRS ${E.inrs}`, 'Compétence en sauvetage secourisme du travail, au titre de l\'organisme', D],
    [`Carte professionnelle CNAPS ${E.cnaps}`, 'Compétence en sûreté', D],
    ['État signalétique des services', 'Justification du parcours militaire invoqué', O],
    ['Diplômes et titres détenus', 'Même si la voie D est invoquée, les titres consolident le dossier', O],
    ['Déclaration d\'intérêts', 'Pièce 3 du dossier, sur le modèle de l\'arrêté du 2 octobre 2023', R],
    [`Certificat Qualiopi ${E.qualiopi}`, 'Capacité à tracer et à évaluer une prestation', D],
    ['Attestation de la structure porteuse', 'Cadre d\'exercice sous convention d\'appui au projet d\'entreprise', R],
    ['Attestation de responsabilité civile professionnelle', 'Couverture de la mission de conseil en prévention', R],
    ['Rapport d\'activité sur les cinq dernières années', 'Exigé au renouvellement. À constituer dès maintenant pour ne pas le reconstituer dans cinq ans', R],
  ], { widths: [30, 54, 16] }));
  ch.push(spacer(), box('Le rapport d\'activité est demandé au renouvellement, pas à la première demande. Ouvrir dès le premier jour d\'activité un registre des missions — date, client, objet, livrable — évite de reconstituer cinq années de mémoire à l\'échéance.', { titre: 'Recommandation ANDRAGOPS — ouvrir le registre tout de suite', ton: 'info' }));

  ch.push(H1('2. Trame d\'attestation de mission, à faire signer par le client', { pageBreakBefore: true }));
  ch.push(P('À reproduire sur le papier à en-tête du client. Une attestation qui décrit des actes de prévention vaut davantage qu\'une attestation qui mentionne une prestation de formation.', { color: C.gris, italics: true, size: H.SZ.petit }));
  ch.push(spacer());
  ch.push(box([
    P([N('Attestation de mission', { bold: true, size: 26, color: C.navy })], { align: AlignmentType.CENTER, after: 160 }),
    P([N('Je soussigné, '), F('nom, prénom et qualité du signataire'), N(', agissant pour '), F('raison sociale et effectif de l\'entreprise'), N(', atteste que Monsieur Damien LEMORT est intervenu au sein de notre établissement dans les conditions suivantes.')]),
    P([N('Période d\'intervention : '), F('du — au')]),
    P([N('Objet de la mission : '), F('objet précis')]),
    P([N('Actes réalisés :')]),
    P([F('évaluation des risques par unité de travail, mise à jour du document unique, construction du plan d\'action, analyse d\'accident, conduite d\'exercice, audit de conformité — décrire ce qui a été effectivement fait')]),
    P([N('Volume : '), F('nombre de journées d\'intervention')]),
    P([N('Cette attestation est délivrée pour servir et valoir ce que de droit.')]),
    P([N('Fait à '), F('lieu'), N(', le '), F('date')]),
    P([N('Signature et cachet de l\'entreprise')]),
  ], { ton: 'or', fill: C.blanc }));

  ch.push(H1('3. Trame de récapitulatif quantifié des actions animées', { pageBreakBefore: true }));
  ch.push(P('Ce tableau consolide le volume d\'activité de prévention. Il donne à l\'instructeur une vue chiffrée de l\'expérience invoquée, ce qu\'une succession d\'attestations ne permet pas.'));
  ch.push(tbl([
    ['Année', 'Référentiel ou dispositif animé', 'Sessions', 'Stagiaires', 'Entreprises'],
    ...Array.from({ length: 6 }, () => [f('année').t, f('intitulé').t, f().t, f().t, f().t]),
    [{ t: 'Total', bold: true, fill: C.bleuClair, color: C.navy }, { t: '', fill: C.bleuClair },
     { t: '', fill: C.bleuClair }, { t: '', fill: C.bleuClair }, { t: '', fill: C.bleuClair }],
  ], { widths: [12, 44, 14, 15, 15] }));
  ch.push(spacer(), box('Renseigner les référentiels par leur intitulé exact — PRAP IBC, sauvetage secourisme du travail, maintien et actualisation des compétences, évacuation — plutôt que par une catégorie générique. L\'instructeur reconnaît les référentiels de l\'INRS.', { titre: 'Précision de remplissage', ton: 'info' }));

  return writeDoc({ file: `${OUT}/04-Bordereau-pieces-justificatives.docx`, sujet: 'Bordereau des pièces justificatives IPRP', children: ch });
}

(async () => {
  await piece1(); await piece2(); await piece3(); await piece4();
})().catch((e) => { console.error('ECHEC', e); process.exit(1); });
