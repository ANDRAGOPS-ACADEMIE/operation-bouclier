/**
 * build-volet4.js — Note de vérification réglementaire (CLAUDE.md §10 et §11).
 * Consigne le résultat de la tentative de re-vérification du 26 juillet 2026,
 * et fixe ce qui peut ou ne peut pas être écrit.
 */
const H = require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/helpers');
const { P, LI, H1, H2, H3, B, N, tbl, box, spacer, pageBreak, cover, writeDoc, C, AlignmentType } = H;
const { E, DATE_DOC, DATE_RECH, F, f } = require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/data');

const OUT = '/home/user/operation-bouclier/preventeur-temps-partage';
const gris = { color: C.gris, italics: true, size: H.SZ.petit };
const NV = { t: 'NON VÉRIFIÉ', color: C.rouge, bold: true, align: AlignmentType.CENTER };
const url = (u) => ({ t: u, color: C.bleu, size: H.SZ.mini });

async function build() {
  const ch = [];
  ch.push(...cover({
    titre: 'Note de vérification réglementaire',
    sousTitre: 'État des vérifications au 26 juillet 2026 — ce qui peut être écrit, ce qui ne peut pas l\'être',
    statut: {
      titre: 'Résultat de la vérification : aucun point confirmé',
      ton: 'alerte',
      texte: [
        'La re-vérification en ligne exigée par le cadrage projet a été tentée le 26 juillet 2026 sur les huit points ouverts. Elle a échoué.',
        'La politique réseau du poste de production refuse l\'accès aux domaines officiels : Légifrance, ministère du Travail, DREETS, Assurance Maladie, Carsat et documentation fiscale répondent tous par un refus de connexion.',
        'Zéro point sur huit a donc pu être confirmé sur source officielle. Cette note organise la vérification manuelle à conduire.',
      ],
    },
    meta: [
      ['Objet', 'Traçabilité des vérifications réglementaires du projet'],
      ['Points ouverts', 'Huit, listés en section 2'],
      ['Points confirmés', 'Aucun'],
      ['Dernière recherche exploitable', `Recherche interne du ${DATE_RECH}, menée sur sources officielles`],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
  }));

  // 1. Méthode
  ch.push(pageBreak(), H1('1. Ce qui a été tenté et pourquoi cela a échoué'));
  ch.push(P('Le cadrage projet impose une règle simple : toute donnée réglementaire doit être revérifiée en ligne avant usage, parce que les textes de santé et sécurité au travail et les dispositifs de la Carsat évoluent chaque année. Cette règle a été appliquée.'));
  ch.push(P('Les huit points ouverts ont été soumis à une recherche documentaire visant exclusivement les sources officielles. La recherche par moteur fonctionne, mais l\'ouverture des pages elles-mêmes est refusée par la politique réseau : chaque tentative de connexion aux domaines officiels se termine par un refus. Un contrôle sur un domaine neutre confirme que le blocage est général et non propre à Légifrance.'));
  ch.push(spacer(), box([
    'Un résumé produit par un moteur de recherche n\'est pas une lecture de la source. Il n\'a donc pas été retenu comme confirmation, même lorsque son contenu paraissait cohérent avec la recherche interne du 16 juillet.',
    'Aucune source commerciale n\'a été utilisée comme substitut : c\'est précisément le type de source qui a produit les montants de sanction non fiables que le cadrage projet signale déjà.',
    'Aucun contournement du refus réseau n\'a été tenté.',
  ], { titre: 'Règle appliquée', ton: 'info' }));

  // 2. Résultat
  ch.push(H1('2. Résultat point par point', { pageBreakBefore: true }));
  ch.push(tbl([
    ['Point ouvert', 'Verdict', 'Ce que cela interdit d\'écrire tant que ce n\'est pas vérifié'],
    ['Montants des sanctions en cas de document unique absent ou non mis à jour', NV,
      'Tout montant, toute classe de contravention, tout multiplicateur applicable à la personne morale, tout régime de récidive. C\'est le point le plus sensible : ces chiffres sont ceux qu\'un dirigeant retient.'],
    ['Conditions de qualification de l\'article D.4644-6', NV,
      'La liste des quatre voies, la formulation exacte de la voie de l\'expérience, la durée de validité de cinq ans, la compétence de la DREETS du domicile, la validité nationale, le contenu du rapport d\'activité.'],
    ['Contenu de l\'article L.4644-1', NV,
      'La hiérarchie entre compétence interne et recours externe, la liste des intervenants extérieurs possibles, et surtout le caractère de préalable de l\'avis du comité social et économique.'],
    ['Arrêté du 2 octobre 2023 sur la déclaration d\'intérêts', NV,
      'Les trois rubriques de la déclaration, l\'existence d\'un modèle annexé, la référence de publication, et le fait que l\'arrêté soit toujours en vigueur.'],
    ['Obligations relatives au document unique et au plan d\'action', NV,
      'Les seuils du premier salarié et de onze salariés, la distinction entre les formes de plan d\'action, la durée de conservation, et toute affirmation sur le portail numérique national de dépôt.'],
    ['Subventions de prévention 2026', NV,
      'Tout montant plancher ou plafond, tout taux de prise en charge, tout seuil d\'effectif, tout intitulé de dispositif présenté comme officiel, et surtout l\'éligibilité d\'une mission d\'intervenant à ces financements.'],
    ['Régime de taxe sur la valeur ajoutée du conseil en prévention', NV,
      'Que le conseil est soumis au taux normal, que l\'attestation d\'exonération ne couvre que les actions de formation, ou qu\'une ventilation est obligatoire sur facture.'],
    ['Modalités de dépôt du dossier auprès de la DREETS Grand Est', NV,
      'L\'adresse postale, le nom de la plateforme ou du téléservice, la liste des pièces exigées, et tout délai d\'instruction.'],
  ], { widths: [26, 13, 61] }));

  ch.push(spacer(), box([
    'Une contradiction a été relevée sans pouvoir être arbitrée : deux résultats de recherche s\'opposent sur le montant plancher des subventions de prévention en 2026, l\'un annonçant un passage de mille à cinq cents euros, l\'autre affichant toujours mille euros. Impossible de déterminer laquelle des deux pages est périmée.',
    'Conséquence directe : le montant de cinq cents euros figurant dans le cadrage projet ne doit pas être réutilisé avant lecture de la page officielle.',
  ], { titre: 'Contradiction non résolue', ton: 'alerte' }));

  // 3. Deux textes postérieurs
  ch.push(H1('3. Deux éléments postérieurs à la recherche du 16 juillet'));
  ch.push(P('La recherche a fait apparaître deux documents dont le cadrage projet ne tient pas compte. Aucun des deux n\'a pu être lu, mais leur existence suffit à imposer une vérification.'));
  ch.push(tbl([
    ['Élément', 'Pourquoi il compte', 'Ce qu\'il faut vérifier'],
    ['Décret n° 2025-729 du 29 juillet 2025, relatif à l\'enregistrement des intervenants en prévention des risques professionnels exerçant en carrières',
      'Un texte de 2025 touchant l\'enregistrement des intervenants est postérieur à la recherche interne. Son intitulé vise les carrières, ce qui laisse penser à une portée limitée, mais cela n\'a pas été vérifié.',
      'Ce décret modifie-t-il les conditions de qualification ou la procédure d\'enregistrement de droit commun ? À lire avant de considérer que l\'article D.4644-6 est inchangé.'],
    ['Liste des intervenants enregistrés dans le Bas-Rhin publiée par la DREETS Grand Est, dont le nom de fichier porte une date de décembre 2025',
      'Les données de concurrence du cadrage projet datent de 2023 : deux cent quatre-vingt-treize intervenants en Grand Est, soixante-quinze dans le Bas-Rhin.',
      'Combien d\'intervenants sont aujourd\'hui enregistrés dans le Bas-Rhin, et quels sont leurs profils ? Une liste nominative actualisée est aussi une cartographie de la concurrence.'],
  ], { widths: [30, 34, 36] }));

  // 4. Carte des sources
  ch.push(H1('4. Où vérifier — sources à ouvrir', { pageBreakBefore: true }));
  ch.push(P('Les adresses ci-dessous ont été identifiées comme les pages officielles pertinentes, mais aucune n\'a été ouverte. Vérifier systématiquement, en haut de page, que la version affichée est bien la version en vigueur et non un millésime antérieur.', gris));

  ch.push(H2('4.1. Sanctions et infractions'));
  ch.push(tbl([
    ['Texte à lire', 'Adresse'],
    ['Code du travail, section des infractions commises par l\'employeur, articles R.4741-1 et suivants',
      url('legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000018493984/')],
    ['Code pénal, article 131-13, montant des amendes contraventionnelles',
      url('legifrance.gouv.fr/codes/article_lc/LEGIARTI000006417259/')],
    ['Code pénal, articles 131-38 et 131-41, peines applicables aux personnes morales',
      url('legifrance.gouv.fr/codes/article_lc/LEGIARTI000006417334')],
  ], { widths: [52, 48] }));
  ch.push(spacer(), box('Point de méthode à trancher lors de la lecture : pour une contravention, le multiplicateur applicable à la personne morale relève-t-il de l\'article 131-38 ou de l\'article 131-41 ? De la réponse dépend le chiffre annoncé. À faire confirmer par un juriste.', { titre: 'Difficulté identifiée', ton: 'alerte' }));

  ch.push(H2('4.2. Enregistrement des intervenants', { before: 240 }));
  ch.push(tbl([
    ['Texte à lire', 'Adresse'],
    ['Code du travail, section relative à l\'enregistrement, articles D.4644-6 à D.4644-11',
      url('legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000025275524/')],
    ['Code du travail, article L.4644-1', url('legifrance.gouv.fr/codes/article_lc/LEGIARTI000043893856/')],
    ['Arrêté du 2 octobre 2023 fixant le modèle de la déclaration d\'intérêts prévue à l\'article D.4644-6',
      url('legifrance.gouv.fr/jorf/id/JORFTEXT000048211191')],
    ['Décret n° 2025-729 du 29 juillet 2025', url('legifrance.gouv.fr/jorf/id/JORFTEXT000052009062')],
    ['DREETS Grand Est, page consacrée aux intervenants en prévention des risques professionnels',
      url('grand-est.dreets.gouv.fr/Devenir-intervenant-en-prevention-des-risques-professionnels')],
  ], { widths: [52, 48] }));
  ch.push(spacer(), box('L\'intitulé de l\'arrêté du 2 octobre 2023 est le seul élément corroboré par le titre de la page officielle indexée. Son contenu et son état de vigueur restent à vérifier.', { titre: 'Seul élément partiellement corroboré', ton: 'info' }));

  ch.push(H2('4.3. Document unique et plan d\'action', { before: 240, pageBreakBefore: true }));
  ch.push(tbl([
    ['Texte à lire', 'Adresse'],
    ['Code du travail, section relative au document unique, articles R.4121-1 à R.4121-4',
      url('legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000023793886/')],
    ['Code du travail, article L.4121-3-1', url('legifrance.gouv.fr/codes/article_lc/LEGIARTI000043893919')],
    ['Loi n° 2021-1018 du 2 août 2021', url('legifrance.gouv.fr/jorf/id/JORFTEXT000043884445')],
    ['Décret n° 2022-395 du 18 mars 2022', url('legifrance.gouv.fr/jorf/id/JORFTEXT000045381978')],
    ['Décret n° 2022-487 du 5 avril 2022, relatif au portail numérique de dépôt',
      url('legifrance.gouv.fr/jorf/id/JORFTEXT000045512364')],
  ], { widths: [52, 48] }));
  ch.push(spacer(), box([
    'Sur le portail numérique de dépôt du document unique, la prudence s\'impose dans les deux sens. Le cadrage projet indique que le portail n\'a pas abouti, ce qui constitue un argument commercial. Cette affirmation n\'a pas pu être vérifiée.',
    'Ne pas écrire que le portail est en vigueur, ni qu\'il ne l\'est pas, avant d\'avoir lu la version en vigueur de l\'article L.4121-3-1 et le décret du 5 avril 2022.',
  ], { titre: 'Prudence dans les deux sens', ton: 'alerte' }));

  ch.push(H2('4.4. Financements et fiscalité', { before: 240 }));
  ch.push(tbl([
    ['Source à consulter', 'Adresse'],
    ['Assurance Maladie – Risques professionnels, évolutions des aides financières au 1er janvier 2026',
      url('ameli.fr/entreprise/actualites/aides-financieres-ce-qui-change-au-1er-janvier-2026')],
    ['Assurance Maladie – Risques professionnels, subventions prévention pour les entreprises de 1 à 49 salariés',
      url('ameli.fr/entreprise/sante-travail/aides-financieres-tpe/subventions-prevention/subventions-prevention')],
    ['Carsat Alsace-Moselle, service des aides financières',
      { t: 'prevention.aides.financieres@carsat-am.fr — panorama en vigueur à télécharger', size: H.SZ.mini }],
    ['Documentation fiscale, exonération applicable à la formation professionnelle continue',
      url('bofip.impots.gouv.fr — rechercher BOI-TVA-CHAMP-30-10-20-50')],
  ], { widths: [52, 48] }));
  ch.push(spacer(), box([
    'Deux questions doivent recevoir une réponse écrite de la Carsat, et non une lecture de page : une prestation intellectuelle de diagnostic réalisée par un intervenant extérieur est-elle une dépense éligible, et les frais de personnel consacrés à la prévention le sont-ils ?',
    'C\'est l\'argument financier central de l\'offre. Il ne peut pas reposer sur une inférence tirée d\'un intitulé de page.',
  ], { titre: 'À obtenir par écrit', ton: 'alerte' }));

  // 5. Ce qui peut être écrit
  ch.push(H1('5. Ce qui peut être écrit dès maintenant', { pageBreakBefore: true }));
  ch.push(P('Tout n\'est pas bloqué. Les éléments suivants ne dépendent d\'aucune vérification externe et peuvent être utilisés sans réserve.'));
  ch.push(tbl([
    ['Catégorie', 'Exemples', 'Pourquoi c\'est utilisable'],
    ['Nos propres choix commerciaux', 'Prix, contenu de la journée mensuelle, cycle sur douze mois, engagements de service, périmètre des formules.',
      'Ce sont nos décisions. Elles n\'ont pas à être vérifiées, seulement assumées.'],
    ['Nos titres et habilitations', `Habilitation INRS ${E.inrs}, certification Qualiopi ${E.qualiopi}, carte professionnelle CNAPS, déclaration d'activité.`,
      'Documents en notre possession, vérifiables par le client lui-même.'],
    ['Nos méthodes', 'Grille d\'audit d\'entrée, cotation de zéro à trois, indice de maturité, méthode de scoring commercial.',
      'Constructions internes, à présenter comme telles et jamais comme des normes.'],
    ['Nos règles déontologiques', 'Séparation du conseil et de la formation, liberté de choix du prestataire, absence de participation au capital d\'un client.',
      'Engagements que nous prenons, plus exigeants que ce que le texte impose.'],
    ['La description du problème', 'Un document unique périmé, un plan d\'action sans responsable, une fonction confiée à quelqu\'un qui n\'a pas le temps.',
      'Constat de terrain, non juridique. Il porte sans citer un seul article.'],
  ], { widths: [22, 44, 34] }));
  ch.push(spacer(), box('L\'argumentaire commercial tient sans aucun chiffre de sanction. Un document unique absent ou périmé se constate en cinq minutes, et c\'est la première pièce demandée lors d\'un contrôle : c\'est un argument plus solide qu\'un montant d\'amende approximatif.', { titre: 'À retenir', ton: 'ok' }));

  // 6. Procédure
  ch.push(H1('6. Procédure de vérification à conduire'));
  ch.push(P('À exécuter depuis un poste disposant d\'un accès internet ordinaire. Cocher et dater au fur et à mesure.'));
  ch.push(tbl([
    ['', 'Étape', 'Priorité', 'Fait le'],
    [{ t: '1', align: AlignmentType.CENTER }, 'Relever sur Légifrance les articles relatifs aux infractions de l\'employeur et les articles correspondants du Code pénal. Noter les montants mot à mot.',
      { t: 'Haute', color: C.rouge, bold: true, align: AlignmentType.CENTER }, ''],
    [{ t: '2', align: AlignmentType.CENTER }, 'Ouvrir la page de l\'Assurance Maladie sur les évolutions des aides au 1er janvier 2026 et arbitrer la contradiction sur le montant plancher.',
      { t: 'Haute', color: C.rouge, bold: true, align: AlignmentType.CENTER }, ''],
    [{ t: '3', align: AlignmentType.CENTER }, 'Obtenir par écrit de la Carsat Alsace-Moselle la réponse sur l\'éligibilité d\'une mission d\'intervenant.',
      { t: 'Haute', color: C.rouge, bold: true, align: AlignmentType.CENTER }, ''],
    [{ t: '4', align: AlignmentType.CENTER }, 'Faire trancher par le cabinet comptable le régime de taxe sur la valeur ajoutée du conseil en prévention.',
      { t: 'Haute', color: C.rouge, bold: true, align: AlignmentType.CENTER }, ''],
    [{ t: '5', align: AlignmentType.CENTER }, 'Lire la version en vigueur de l\'article D.4644-6 et vérifier l\'effet du décret du 29 juillet 2025.',
      { t: 'Moyenne', color: C.or, bold: true, align: AlignmentType.CENTER }, ''],
    [{ t: '6', align: AlignmentType.CENTER }, 'Télécharger le modèle officiel de déclaration d\'intérêts annexé à l\'arrêté du 2 octobre 2023 et vérifier son état de vigueur.',
      { t: 'Moyenne', color: C.or, bold: true, align: AlignmentType.CENTER }, ''],
    [{ t: '7', align: AlignmentType.CENTER }, 'Vérifier l\'état d\'application du portail numérique de dépôt du document unique.',
      { t: 'Moyenne', color: C.or, bold: true, align: AlignmentType.CENTER }, ''],
    [{ t: '8', align: AlignmentType.CENTER }, 'Relever sur le site de la DREETS Grand Est les modalités de dépôt, les pièces exigées et l\'adresse du service. À croiser avec l\'appel de pré-qualification.',
      { t: 'Moyenne', color: C.or, bold: true, align: AlignmentType.CENTER }, ''],
    [{ t: '9', align: AlignmentType.CENTER }, 'Télécharger la liste actualisée des intervenants enregistrés dans le Bas-Rhin et mettre à jour l\'analyse de la concurrence.',
      { t: 'Basse', align: AlignmentType.CENTER }, ''],
  ], { widths: [6, 62, 16, 16] }));

  ch.push(H1('7. Journal de vérification', { pageBreakBefore: true }));
  ch.push(P('À tenir au fil des vérifications. Ce journal est la preuve, en cas de contestation, que les affirmations portées dans les livrables reposent sur une source lue et datée.', gris));
  ch.push(tbl([
    ['Date', 'Point vérifié', 'Source consultée', 'Ce qui a été relevé', 'Livrables à corriger'],
    ...Array.from({ length: 12 }, () => ['', '', '', '', '']),
  ], { widths: [10, 20, 22, 30, 18] }));
  ch.push(spacer(), box([
    'Règle de mise à jour : dès qu\'un point est confirmé, corriger tous les livrables concernés et supprimer la mention d\'avertissement correspondante. Un document qui porte encore un avertissement alors que le point est vérifié finit par décrédibiliser tous les avertissements.',
    'Règle de péremption : reprendre cette note au moins une fois par an. Les dispositifs de la Carsat changent au 1er janvier, et les textes de santé et sécurité au travail évoluent en continu.',
  ], { titre: 'Deux règles de tenue', ton: 'info' }));

  return writeDoc({ file: `${OUT}/13-Note-verification-reglementaire.docx`, sujet: 'Note de vérification réglementaire', children: ch });
}

build().catch((e) => { console.error('ECHEC', e); process.exit(1); });
