/**
 * build-volet5.js — Pièces complémentaires : courrier de transmission,
 * note au comité social et économique, annexes 1 et 8 du contrat,
 * modèle de désignation du salarié compétent.
 */
const H = require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/helpers');
const { P, LI, H1, H2, H3, B, N, tbl, box, spacer, pageBreak, cover, writeDoc, C, AlignmentType } = H;
const { E, DATE_DOC, F, f, MENTION_VERIF, DEONTO, POSITIONNEMENT } =
  require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/data');

const OUT = '/home/user/operation-bouclier/preventeur-temps-partage';
const gris = { color: C.gris, italics: true, size: H.SZ.petit };
const CENT = AlignmentType.CENTER;
const LBL = (t) => ({ t, bold: true, color: C.navy, fill: C.bleuClair });

// =====================================================================
// 14 — Courrier de transmission du dossier à la DREETS
// =====================================================================
async function courrier() {
  const ch = [];
  ch.push(P([N(E.raison, { bold: true, color: C.navy, size: 26 })], { after: 40 }));
  ch.push(P([N(`${E.adresse}`, { size: H.SZ.petit, color: C.gris })], { after: 20 }));
  ch.push(P([N(`${E.tel} — ${E.mail}`, { size: H.SZ.petit, color: C.gris })], { after: 400 }));

  ch.push(P([N('Damien LEMORT', { bold: true })], { after: 20 }));
  ch.push(P([F('adresse personnelle du demandeur')], { after: 400 }));

  ch.push(P([N('DREETS Grand Est', { bold: true })], { align: AlignmentType.RIGHT, after: 20 }));
  ch.push(P([N('Pôle politique du travail', {})], { align: AlignmentType.RIGHT, after: 20 }));
  ch.push(P([F('adresse exacte à confirmer lors de l\'appel')], { align: AlignmentType.RIGHT, after: 300 }));

  ch.push(P([N('À Strasbourg, le '), F('date')], { align: AlignmentType.RIGHT, after: 300 }));

  ch.push(P([B('Objet : '), N('demande d\'enregistrement en qualité d\'intervenant en prévention des risques professionnels — personne physique')], { after: 60 }));
  ch.push(P([B('Références : '), N('article D.4644-6 du Code du travail')], { after: 60 }));
  ch.push(P([B('Pièces jointes : '), N('dossier de demande et pièces justificatives, selon bordereau joint')], { after: 300 }));

  ch.push(P('Madame, Monsieur,', { after: 200 }));
  ch.push(P('J\'ai l\'honneur de solliciter mon enregistrement en qualité d\'intervenant en prévention des risques professionnels, à titre de personne physique, auprès de vos services.'));
  ch.push(P([N('Je me présente au titre de l\'expérience professionnelle acquise dans le domaine de la prévention des risques professionnels. J\'exerce comme formateur en santé et sécurité au travail au sein d\'ANDRAGOPS Académie, organisme certifié Qualiopi au titre des actions de formation et habilité par l\'INRS pour le dispositif de sauvetage secourisme du travail, sous le numéro '), N(E.inrs, { bold: true }), N('.')]));
  ch.push(P('Mon activité couvre l\'animation du référentiel de prévention des risques liés à l\'activité physique, l\'évaluation du risque incendie et l\'organisation des exercices d\'évacuation, ainsi que la conception et la conduite d\'exercices de gestion de crise. Le dossier joint détaille ces éléments et les justificatifs correspondants.'));
  ch.push(P([N('Je sollicite un enregistrement portant sur les domaines technique et organisationnel, et sur les spécialités suivantes : sécurité au travail, organisation du travail, risques liés à l\'activité physique et gestion de crise.')]));
  ch.push(P([N('Je précise que j\'exerce actuellement dans le cadre d\'une convention d\'appui au projet d\'entreprise, portée par la couveuse CRÉACITÉ à Strasbourg. La demande est présentée à titre personnel ; elle pourra être complétée par une demande au nom de la personne morale après création de la société.')]));
  ch.push(P('Je reste à votre disposition pour tout complément d\'information ou pour tout entretien que vous jugeriez utile.'));
  ch.push(P('Je vous prie d\'agréer, Madame, Monsieur, l\'expression de ma considération distinguée.', { after: 400 }));
  ch.push(P([N('Damien LEMORT', { bold: true })], { align: AlignmentType.RIGHT, after: 20 }));
  ch.push(P([N('Gérant, ANDRAGOPS Académie', { size: H.SZ.petit, color: C.gris })], { align: AlignmentType.RIGHT }));

  ch.push(pageBreak(), H1('Notes de rédaction — à supprimer avant envoi'));
  ch.push(LI('Vérifier l\'adresse exacte et le service destinataire lors de l\'appel de pré-qualification. Une adresse erronée retarde l\'instruction.', gris));
  ch.push(LI('Si l\'appel a eu lieu, ajouter une phrase de rappel : « Faisant suite à notre échange téléphonique du ... avec ... ». Cela rattache le dossier à un interlocuteur identifié.', gris));
  ch.push(LI('Ne pas joindre de plaquette commerciale. La demande porte sur une qualification personnelle, pas sur une offre de prestation.', gris));
  ch.push(LI('Conserver une copie complète du dossier envoyé, ainsi que la preuve de dépôt ou l\'accusé de réception.', gris));

  return writeDoc({ file: `${OUT}/14-Courrier-transmission-DREETS.docx`, sujet: 'Courrier de transmission DREETS', children: ch });
}

// =====================================================================
// 15 — Note d'information au comité social et économique
// =====================================================================
async function noteCSE() {
  const ch = [];
  ch.push(...cover({
    titre: 'Note d\'information au comité social et économique',
    sousTitre: 'Recours envisagé à un intervenant en prévention des risques professionnels extérieur',
    statut: {
      titre: 'Document remis au client, destiné à son instance',
      ton: 'info',
      texte: [
        'Cette note est fournie par ANDRAGOPS Académie à l\'entreprise cliente pour l\'aider à consulter son comité social et économique. Elle est rédigée du point de vue de l\'employeur : c\'est lui qui la présente, pas nous.',
        'Le recueil de l\'avis relève de la seule responsabilité de l\'employeur. Nous fournissons l\'information ; nous n\'intervenons ni dans la convocation, ni dans le débat, ni dans la rédaction du procès-verbal.',
      ],
    },
    meta: [
      ['Entreprise', f('raison sociale').t],
      ['Instance consultée', 'Comité social et économique'],
      ['Objet de la consultation', 'Recours à un intervenant en prévention des risques professionnels extérieur'],
      ['Date de la réunion', f('date').t],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
  }));

  ch.push(pageBreak(), H1('1. Pourquoi cette consultation a lieu'));
  ch.push(P('L\'article L.4644-1 du Code du travail organise la manière dont l\'employeur assure les activités de protection et de prévention des risques professionnels. Il doit d\'abord désigner un ou plusieurs salariés compétents en interne. À défaut de compétence interne suffisante, il peut faire appel à des intervenants extérieurs, et cette décision est précédée de l\'avis du comité social et économique.'));
  ch.push(P('La présente note a pour objet de donner à l\'instance les éléments nécessaires pour rendre cet avis en connaissance de cause.'));
  ch.push(spacer(), MENTION_VERIF());

  ch.push(H1('2. La situation de l\'entreprise'));
  ch.push(tbl([
    [LBL('Effectif concerné'), f('effectif').t],
    [LBL('Salarié ou salariés compétents désignés'), f('nom, fonction, date de désignation').t],
    [LBL('Temps consacré à la mission'), f('temps réellement disponible pour la fonction').t],
    [LBL('Formation reçue par la personne désignée'), f('formation suivie, ou mention « aucune »').t],
    [LBL('Constat conduisant au recours externe'), f('exposer ce qui ne peut pas être couvert en interne').t],
  ], { widths: [36, 64], header: false, zebra: false }));
  ch.push(spacer(), box('Cette section est la plus regardée par les représentants du personnel. Une désignation formelle sans temps ni formation se voit immédiatement, et le recours externe apparaît alors comme la correction d\'une carence plutôt que comme un renfort. Mieux vaut l\'exposer que le laisser découvrir.', { titre: 'Conseil de présentation', ton: 'info' }));

  ch.push(H1('3. Ce qui est envisagé', { pageBreakBefore: true }));
  ch.push(P('L\'entreprise envisage de confier à un intervenant extérieur une mission récurrente d\'appui à la prévention, à raison d\'une journée par mois sur site, dans le cadre d\'un contrat annuel.'));
  ch.push(tbl([
    ['Domaine', 'Contenu de l\'intervention'],
    ['Évaluation des risques', 'Mise à jour du document unique et du plan d\'action de prévention.'],
    ['Analyse des événements', 'Analyse des accidents et des presqu\'accidents, recherche des causes, suivi des mesures correctives.'],
    ['Animation', 'Causeries et quarts d\'heure sécurité auprès des équipes.'],
    ['Conformité', 'Suivi du calendrier réglementaire : recyclages, vérifications périodiques, registres, exercices d\'évacuation.'],
    ['Contrôles', 'Préparation aux visites de l\'inspection du travail et de la Carsat.'],
    ['Instance', 'Interface avec le comité social et économique sur les sujets de santé et de sécurité.'],
    ['Appui interne', 'Accompagnement et outillage du ou des salariés compétents désignés.'],
  ], { widths: [26, 74] }));

  ch.push(H1('4. Qui est l\'intervenant'));
  ch.push(tbl([
    [LBL('Intervenant'), `${E.gerant}, ${E.raison}`],
    [LBL('Qualité'), 'Intervenant en prévention des risques professionnels enregistré auprès de la DREETS Grand Est'],
    [LBL('Numéro et date du récépissé'), f('à compléter dès obtention').t],
    [LBL('Domaines et spécialités enregistrés'), f('reprendre les mentions du récépissé').t],
    [LBL('Autres titres'), `Habilitation INRS ${E.inrs} — Certification Qualiopi ${E.qualiopi}`],
    [LBL('Assurance'), 'Responsabilité civile professionnelle — attestation jointe au contrat'],
  ], { widths: [32, 68], header: false, zebra: false }));
  ch.push(spacer(), box('Tant que le récépissé n\'est pas obtenu, cette note ne peut pas être remise : l\'instance serait consultée sur le recours à un intervenant qui n\'a pas encore la qualité invoquée.', { titre: 'Condition préalable', ton: 'alerte' }));

  ch.push(H1('5. Ce que le recours ne change pas', { pageBreakBefore: true }));
  ch.push(LI('L\'employeur reste seul débiteur de ses obligations en matière de santé et de sécurité. Le recours à un intervenant extérieur ne transfère aucune responsabilité.'));
  ch.push(LI('Le ou les salariés compétents désignés conservent leur mission. L\'intervenant les appuie, il ne les remplace pas.'));
  ch.push(LI('Les attributions du comité social et économique en matière de santé, de sécurité et de conditions de travail restent inchangées.'));
  ch.push(LI('Le suivi médical individuel des salariés continue de relever du service de prévention et de santé au travail auquel l\'entreprise adhère.'));

  ch.push(H1('6. Prévention des conflits d\'intérêts'));
  ch.push(P('L\'intervenant exerce également une activité de formation professionnelle. Une préconisation issue de sa mission de conseil peut donc porter sur une action qu\'il commercialise par ailleurs. Les règles suivantes figurent au contrat.'));
  DEONTO.forEach((r) => ch.push(LI(r)));
  ch.push(spacer(), box('Le contrat ne comporte aucune clause d\'exclusivité ni obligation d\'achat de formation. L\'entreprise reste libre du choix du prestataire pour toute action préconisée.', { titre: 'Point à signaler à l\'instance', ton: 'or' }));

  ch.push(H1('7. Données personnelles'));
  ch.push(P('L\'exécution de la mission conduit l\'intervenant à accéder à des informations concernant les salariés : suivi des formations et des habilitations, analyse des accidents du travail, observation des situations de travail. Ces traitements sont encadrés par une annexe au contrat, qui précise les catégories de données, les finalités, les durées de conservation et les mesures de sécurité. L\'intervenant est tenu à la confidentialité pendant et après la mission.'));

  ch.push(H1('8. Avis demandé'));
  ch.push(P('Le comité social et économique est invité à rendre un avis sur le recours envisagé à un intervenant en prévention des risques professionnels extérieur, dans les conditions décrites ci-dessus.'));
  ch.push(spacer());
  ch.push(H2('Modèle d\'extrait de procès-verbal'));
  ch.push(P('À adapter par l\'entreprise et à joindre au contrat.', gris));
  ch.push(spacer());
  ch.push(box([
    P([N('Extrait du procès-verbal de la réunion du comité social et économique', { bold: true, size: 24, color: C.navy })], { align: CENT, after: 160 }),
    P([N('Entreprise : '), F('raison sociale')]),
    P([N('Date de la réunion : '), F('date'), N('  —  Présents : '), F('liste ou renvoi à la feuille d\'émargement')]),
    P([N('Point à l\'ordre du jour : consultation sur le recours à un intervenant en prévention des risques professionnels extérieur, en application de l\'article L.4644-1 du Code du travail.')]),
    P([N('Après présentation de la note d\'information et échanges, le comité social et économique rend l\'avis suivant :')]),
    P([F('avis favorable, avis défavorable, ou avis favorable assorti des observations suivantes')]),
    P([N('Résultat du vote : '), F('pour, contre, abstentions')]),
    P([N('Fait à '), F('lieu'), N(', le '), F('date')]),
    P([N('Signature du président et du secrétaire')]),
  ], { ton: 'or', fill: C.blanc }));

  return writeDoc({ file: `${OUT}/15-Note-information-CSE.docx`, sujet: 'Note d\'information au CSE', children: ch });
}

// =====================================================================
// 16 — Annexe 1 du contrat : périmètre détaillé des prestations
// =====================================================================
async function annexePerimetre() {
  const ch = [];
  const I = { t: 'Inclus', align: CENT };
  const O = { t: 'Option', align: CENT, color: C.or, bold: true };
  const X = { t: 'Non inclus', align: CENT, color: C.gris };

  ch.push(...cover({
    titre: 'Annexe 1 — Périmètre détaillé des prestations',
    sousTitre: 'Annexe au contrat de mission d\'intervenant en prévention des risques professionnels',
    statut: {
      titre: 'Annexe contractuelle — projet',
      ton: 'alerte',
      texte: [
        'Cette annexe fait partie intégrante du contrat et engage le prestataire. Elle doit être relue avec le contrat par un juriste avant signature.',
        'Une prestation qui ne figure pas dans cette annexe n\'est pas due. Une prestation qui y figure sans condition est due douze fois par an.',
      ],
    },
    meta: [
      ['Contrat', f('référence et date du contrat').t],
      ['Client', f('raison sociale').t],
      ['Formule souscrite', f('ESSENTIEL, RENFORCÉ ou INTÉGRAL').t],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
  }));

  ch.push(pageBreak(), H1('1. Tableau de périmètre par formule'));
  ch.push(tbl([
    ['Prestation', 'ESSENTIEL', 'RENFORCÉ', 'INTÉGRAL'],
    ['Journées d\'intervention sur site par an', { t: '12', align: CENT }, { t: '12', align: CENT }, { t: '12', align: CENT }],
    ['Mise à jour du document unique d\'évaluation des risques', I, I, I],
    ['Mise à jour du plan d\'action de prévention', I, I, I],
    ['Analyse des accidents et des presqu\'accidents', I, I, I],
    ['Arbre des causes sur événement significatif', I, I, I],
    ['Animation des causeries et quarts d\'heure sécurité', I, I, I],
    ['Suivi du calendrier réglementaire', I, I, I],
    ['Tenue et contrôle des registres', I, I, I],
    ['Préparation aux contrôles', I, I, I],
    ['Appui au salarié compétent désigné', I, I, I],
    ['Relevé de visite après chaque intervention', I, I, I],
    ['Revue annuelle avec la direction', I, I, I],
    ['Interface avec le comité social et économique', O, I, I],
    ['Exercice d\'évacuation accompagné', { t: '1 par an', align: CENT }, { t: '1 par an', align: CENT }, { t: '2 par an', align: CENT }],
    ['Assistance entre deux visites', { t: 'Réponse sous 48 h', align: CENT }, { t: 'Réponse sous 24 h', align: CENT }, { t: 'Réponse sous 24 h', align: CENT }],
    ['Plans de prévention et protocoles de sécurité', O, I, I],
    ['Accompagnement en cas de contrôle sur site', O, O, I],
    ['Intervention après événement grave', X, X, X],
    ['Actions de formation', X, X, X],
    ['Vérifications périodiques réglementaires', X, X, X],
  ], { widths: [46, 18, 18, 18] }));
  ch.push(spacer(), box([
    'Les prestations marquées « Option » sont réalisées sur demande, dans la limite des douze journées incluses. Elles ne donnent pas lieu à une journée supplémentaire.',
    'Les prestations marquées « Non inclus » font l\'objet d\'un devis distinct. L\'intervention après un événement grave est mobilisable à tout moment, en sus des journées prévues.',
  ], { titre: 'Lecture du tableau', ton: 'info' }));

  ch.push(H1('2. Description de chaque prestation', { pageBreakBefore: true }));
  ch.push(tbl([
    ['Prestation', 'Ce qui est fait', 'Livrable', 'Fréquence'],
    ['Document unique', 'Revue des unités de travail, actualisation de l\'identification et de la cotation des risques, intégration des événements survenus et des changements d\'organisation.',
      'Document unique à jour, version datée, versions antérieures conservées', { t: 'À chaque visite', align: CENT }],
    ['Plan d\'action', 'Revue de l\'avancement, clôture des actions réalisées, ouverture des actions nouvelles, arbitrage des priorités avec la direction.',
      'Plan d\'action à jour avec responsables et échéances', { t: 'À chaque visite', align: CENT }],
    ['Analyse des événements', 'Recueil des faits, recherche des causes immédiates et profondes, formulation de mesures correctives, vérification de leur mise en œuvre.',
      'Fiche d\'analyse par événement', { t: 'À chaque événement', align: CENT }],
    ['Causerie sécurité', 'Choix du thème à partir des constats du mois, préparation du support, animation auprès d\'une équipe, émargement.',
      'Support et feuille de présence', { t: 'À chaque visite', align: CENT }],
    ['Calendrier réglementaire', 'Inventaire et suivi des échéances : recyclages, vérifications périodiques, exercices, contrôles.',
      'Échéancier annuel tenu à jour', { t: 'À chaque visite', align: CENT }],
    ['Registres', 'Contrôle de la tenue des registres obligatoires et signalement des écarts.',
      'Relevé des écarts', { t: 'Trimestrielle', align: CENT }],
    ['Préparation aux contrôles', 'Revue des pièces exigibles, organisation du classement, simulation de la demande.',
      'Liste des pièces et état de disponibilité', { t: 'Annuelle', align: CENT }],
    ['Appui au salarié compétent', 'Transfert de méthode, remise d\'outils, réponse aux questions, montée en autonomie progressive.',
      'Outils remis', { t: 'À chaque visite', align: CENT }],
    ['Exercice d\'évacuation', 'Construction du scénario, conduite, observation, débriefing, plan d\'amélioration.',
      'Compte rendu d\'exercice', { t: 'Selon formule', align: CENT }],
    ['Revue annuelle', 'Bilan chiffré de l\'année, indicateurs, écarts résiduels, feuille de route de l\'année suivante.',
      'Rapport annuel', { t: 'Annuelle', align: CENT }],
  ], { widths: [16, 42, 26, 16] }));

  ch.push(H1('3. Ce que le client fournit'));
  ch.push(LI('Un accès aux locaux et aux postes de travail concernés par la visite.'));
  ch.push(LI('Un interlocuteur désigné, disponible aux points d\'ouverture et de clôture de chaque journée.'));
  ch.push(LI('Les documents nécessaires : document unique existant, registres, attestations de formation, rapports de vérification, déclarations d\'accident.'));
  ch.push(LI('L\'information des événements survenus depuis la visite précédente.'));
  ch.push(LI('Un espace de travail permettant le traitement documentaire sur site.'));
  ch.push(spacer(), box('En l\'absence de ces éléments, la journée est due mais son contenu est réduit à ce qui a pu être réalisé. Le relevé de visite en fait mention.', { titre: 'Conséquence', ton: 'alerte' }));

  return writeDoc({ file: `${OUT}/16-Annexe1-Perimetre-prestations.docx`, sujet: 'Annexe 1 — Périmètre des prestations', children: ch });
}

// =====================================================================
// 17 — Annexe 8 du contrat : données à caractère personnel
// =====================================================================
async function annexeRGPD() {
  const ch = [];
  ch.push(...cover({
    titre: 'Annexe 8 — Traitement des données à caractère personnel',
    sousTitre: 'Annexe au contrat de mission d\'intervenant en prévention des risques professionnels',
    statut: {
      titre: 'Trame à faire valider — ne pas signer en l\'état',
      ton: 'alerte',
      texte: [
        'Cette annexe engage la structure au-delà de la durée du contrat. Elle doit être relue par un juriste ou un délégué à la protection des données avant toute signature.',
        'Un point appelle une analyse particulière : l\'analyse des accidents du travail peut faire apparaître des données relatives à la santé, qui bénéficient d\'une protection renforcée. Le traitement de ces données ne peut pas être réglé par une clause standard.',
        'La qualification exacte des rôles entre le client et le prestataire doit être confirmée : elle détermine les obligations de chacun.',
      ],
    },
    meta: [
      ['Contrat', f('référence et date').t],
      ['Client', f('raison sociale — détermine les finalités et les moyens').t],
      ['Prestataire', `${E.raison} — agit sur instructions documentées du client`],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
  }));

  ch.push(pageBreak(), H1('1. Objet'));
  ch.push(P('La présente annexe précise les conditions dans lesquelles le prestataire traite, pour le compte du client, des données à caractère personnel dans le cadre de la mission définie au contrat.'));

  ch.push(H1('2. Catégories de données et personnes concernées'));
  ch.push(tbl([
    ['Catégorie de données', 'Personnes concernées', 'Finalité', 'Origine'],
    ['Identité et affectation : nom, prénom, poste, unité de travail, horaires', 'Salariés du client',
      'Rattacher un risque à une situation de travail réelle et suivre les obligations individuelles', 'Client'],
    ['Formations et habilitations : intitulés, dates, échéances de recyclage', 'Salariés du client',
      'Tenir le calendrier des recyclages et identifier les écarts', 'Client'],
    ['Événements : circonstances d\'un accident du travail ou d\'un presqu\'accident, lésions déclarées, durée d\'arrêt',
      'Salariés concernés par un événement', 'Analyser les causes et proposer des mesures correctives', 'Client'],
    ['Observations de terrain : gestes, postures, contraintes du poste', 'Salariés observés',
      'Analyser les situations de travail et proposer des améliorations', 'Prestataire'],
    ['Contacts professionnels : nom, fonction, téléphone, courriel', 'Représentants du personnel, encadrement, interlocuteurs désignés',
      'Exécuter la mission et assurer les échanges', 'Client'],
  ], { widths: [30, 22, 32, 16] }));
  ch.push(spacer(), box([
    'Les données figurant en troisième ligne peuvent constituer des données relatives à la santé. Le prestataire ne collecte aucune donnée médicale : il n\'accède ni au dossier médical, ni aux avis d\'aptitude, ni aux échanges avec le médecin du travail.',
    'Le traitement se limite aux informations nécessaires à l\'analyse des causes de l\'événement. Chaque fois que l\'analyse peut être conduite sans identifier la personne, l\'anonymisation est appliquée.',
    'Cette limitation doit être confirmée juridiquement avant signature.',
  ], { titre: 'Données de santé — point à faire trancher', ton: 'alerte' }));

  ch.push(H1('3. Engagements du prestataire', { pageBreakBefore: true }));
  ch.push(tbl([
    ['Engagement', 'Contenu'],
    ['Instructions', 'Ne traiter les données que pour l\'exécution de la mission et sur instructions documentées du client, y compris pour tout transfert.'],
    ['Limitation', 'Ne collecter que les données nécessaires. Ne pas réutiliser les données à d\'autres fins, notamment commerciales.'],
    ['Confidentialité', 'Garantir la confidentialité, y compris après la fin du contrat. Aucune communication à un tiers sans autorisation écrite du client, sauf obligation légale.'],
    ['Sécurité', 'Mettre en œuvre des mesures techniques et organisationnelles appropriées, détaillées en section 5.'],
    ['Sous-traitance ultérieure', 'Ne recourir à aucun sous-traitant sans autorisation écrite préalable et spécifique du client.'],
    ['Assistance', 'Assister le client en cas de demande d\'exercice de droits émanant d\'une personne concernée, et le renvoyer vers le client s\'il est saisi directement.'],
    ['Violation de données', 'Notifier au client toute violation de données dans les meilleurs délais après en avoir pris connaissance, avec les éléments permettant au client de remplir ses propres obligations.'],
    ['Registre', 'Tenir un registre des traitements réalisés pour le compte du client.'],
    ['Fin de contrat', 'Au terme du contrat, restituer ou détruire les données selon l\'instruction du client, et en justifier.'],
  ], { widths: [24, 76] }));
  ch.push(spacer(), box(`Le délai de notification d'une violation de données doit être arrêté au contrat : ${f('délai à fixer').t}. Ne pas laisser cette mention indéterminée.`, { titre: 'Mention à compléter', ton: 'alerte' }));

  ch.push(H1('4. Durées de conservation'));
  ch.push(tbl([
    ['Donnée', 'Durée retenue par le prestataire', 'Observation'],
    ['Documents de travail liés à une visite', f('durée à fixer').t, 'Durée nécessaire au suivi de la mission, à arrêter avec le client.'],
    ['Livrables remis au client', f('durée à fixer').t, 'Le client conserve l\'original ; le prestataire conserve une copie pour la traçabilité de sa mission.'],
    ['Contacts professionnels', f('durée à fixer').t, 'Durée de la relation contractuelle, puis suppression.'],
    ['Éléments d\'analyse d\'accident', f('durée à fixer').t, 'Durée courte, l\'analyse une fois remise appartenant au client.'],
  ], { widths: [26, 24, 50] }));
  ch.push(spacer(), box([
    'Attention à ne pas confondre deux durées. La conservation du document unique et de ses versions successives incombe au client, sur une durée longue fixée par les textes. Elle n\'est pas de la responsabilité du prestataire.',
    'Les durées à porter ci-dessus sont celles pendant lesquelles le prestataire conserve ses propres copies de travail. Elles doivent être courtes et justifiées.',
  ], { titre: 'Distinction à ne pas manquer', ton: 'info' }));

  ch.push(H1('5. Mesures de sécurité'));
  ch.push(LI('Postes de travail protégés par mot de passe, session verrouillée en cas d\'absence, chiffrement du support de stockage.'));
  ch.push(LI('Sauvegarde régulière, sur un support distinct et protégé.'));
  ch.push(LI('Transmission des livrables par un moyen sécurisé. Aucun envoi de pièce contenant des données nominatives sans protection.'));
  ch.push(LI('Aucun stockage sur support amovible non chiffré, aucun document nominatif laissé sur site.'));
  ch.push(LI('Accès limité aux seules personnes de la structure participant à la mission.'));
  ch.push(LI('Destruction sécurisée des documents papier de travail après remise du livrable.'));
  ch.push(spacer(), box(`Ces mesures doivent correspondre à ce qui est réellement mis en œuvre. Une mesure annoncée mais non appliquée aggrave la situation en cas d'incident. À revoir poste par poste avant signature : ${f('vérification à conduire').t}.`, { titre: 'Sincérité des mesures déclarées', ton: 'alerte' }));

  ch.push(H1('6. Information des personnes concernées'));
  ch.push(P('L\'information des salariés relève du client, qui détermine les finalités du traitement. Le prestataire fournit sur demande les éléments descriptifs nécessaires à cette information.'));
  ch.push(P('Le prestataire signale au client toute situation dans laquelle l\'information des personnes lui paraît insuffisante au regard des traitements réalisés.'));

  return writeDoc({ file: `${OUT}/17-Annexe8-Donnees-personnelles.docx`, sujet: 'Annexe 8 — Données à caractère personnel', children: ch });
}

// =====================================================================
// 18 — Modèle de désignation du salarié compétent
// =====================================================================
async function designation() {
  const ch = [];
  ch.push(...cover({
    titre: 'Modèle de désignation du salarié compétent',
    sousTitre: 'Document de l\'employeur — annexe 5 au contrat',
    statut: {
      titre: 'Modèle fourni au client',
      ton: 'info',
      texte: [
        'La désignation d\'un ou plusieurs salariés compétents incombe à l\'employeur. Ce modèle est mis à sa disposition ; il ne se substitue pas à sa décision.',
        'Une désignation qui se limite à nommer une personne, sans périmètre ni moyens, remplit mal son objet. Les sections 2 et 3 du modèle sont donc les plus importantes.',
      ],
    },
    meta: [
      ['Entreprise', f('raison sociale').t],
      ['Effectif', f('effectif').t],
      ['Date de la désignation', f('date').t],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
  }));

  ch.push(pageBreak(), H1('Modèle'));
  ch.push(box([
    P([N('Désignation d\'un salarié compétent en matière de protection et de prévention des risques professionnels', { bold: true, size: 24, color: C.navy })], { align: CENT, after: 200 }),
    P([N('Je soussigné, '), F('nom, prénom et qualité du représentant légal'), N(', agissant en qualité de représentant légal de '), F('raison sociale'), N(', désigne :')]),
    P([F('nom, prénom et fonction du salarié désigné')]),
    P([N('en qualité de salarié compétent pour s\'occuper des activités de protection et de prévention des risques professionnels de l\'entreprise, en application de l\'article L.4644-1 du Code du travail.')]),
    P([N('Périmètre de la mission', { bold: true, color: C.navy })]),
    P([F('énumérer les activités confiées : tenue du document unique, suivi du plan d\'action, suivi des formations et des vérifications, animation de la prévention, préparation des contrôles')]),
    P([N('Moyens accordés', { bold: true, color: C.navy })]),
    P([N('Temps consacré à la mission : '), F('nombre d\'heures ou de jours par mois')]),
    P([N('Formation : '), F('formation suivie ou programmée')]),
    P([N('Moyens matériels et accès : '), F('outils, documentation, accès aux informations')]),
    P([N('Rattachement hiérarchique pour la mission : '), F('à préciser')]),
    P([N('Le salarié désigné dispose du temps et des moyens nécessaires à l\'exercice de sa mission. Il ne peut subir de préjudice en raison de son activité de prévention.')]),
    P([N('Fait à '), F('lieu'), N(', le '), F('date')]),
  ], { ton: 'or', fill: C.blanc }));
  ch.push(spacer());
  ch.push(tbl([
    [{ t: 'Signature de l\'employeur', bold: true, color: C.navy, fill: C.bleuClair, align: CENT },
     { t: 'Signature du salarié désigné', bold: true, color: C.navy, fill: C.bleuClair, align: CENT }],
    [{ t: '\n\n' }, { t: '\n\n' }],
  ], { widths: [50, 50], header: false, zebra: false }));

  ch.push(H1('Points de vigilance', { pageBreakBefore: true }));
  ch.push(tbl([
    ['Point', 'Pourquoi c\'est important'],
    ['Le temps accordé doit être chiffré', 'Une désignation sans temps identifié est une désignation de façade. C\'est le premier point relevé par les représentants du personnel et par un contrôleur.'],
    ['Le périmètre doit être énuméré', 'Une formule générale ne permet ni au salarié de savoir ce qu\'on attend de lui, ni à l\'employeur de vérifier que c\'est fait.'],
    ['La formation doit être prévue', 'Désigner une personne sans lui donner les moyens de comprendre sa mission revient à lui transférer une charge sans la compétence correspondante.'],
    ['Le salarié doit accepter', 'La signature du salarié désigné évite la contestation ultérieure et matérialise l\'échange sur les moyens.'],
    ['L\'instance doit être informée', 'Le comité social et économique est informé de la désignation ; ce point est à traiter en même temps que la consultation sur le recours externe.'],
    ['La désignation doit être révisée', 'Un départ, un changement de fonction ou une évolution d\'effectif rend la désignation caduque en pratique. La revoir chaque année.'],
  ], { widths: [30, 70] }));
  ch.push(spacer(), box(POSITIONNEMENT, { titre: 'Notre place par rapport à cette désignation', ton: 'or' }));

  return writeDoc({ file: `${OUT}/18-Modele-designation-salarie-competent.docx`, sujet: 'Modèle de désignation du salarié compétent', children: ch });
}

(async () => {
  await courrier(); await noteCSE(); await annexePerimetre(); await annexeRGPD(); await designation();
})().catch((e) => { console.error('ECHEC', e); process.exit(1); });
