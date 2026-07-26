/**
 * build-volet3b.js — Volet 3 : méthode d'audit d'entrée (§9-5)
 * et formation du salarié compétent (§9-8).
 */
const H = require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/helpers');
const { P, LI, H1, H2, H3, B, N, tbl, box, spacer, pageBreak, cover, writeDoc, C, AlignmentType } = H;
const { E, DATE_DOC, F, f, MENTION_VERIF, LEGENDE_OR, POSITIONNEMENT } =
  require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/data');

const OUT = '/home/user/operation-bouclier/preventeur-temps-partage';
const gris = { color: C.gris, italics: true, size: H.SZ.petit };
const CENT = AlignmentType.CENTER;

// Colonnes de cotation vierges, identiques sur toutes les grilles.
const COT = () => [{ t: '', align: CENT }, { t: '', align: CENT }];

/** Grille d'un domaine : items à coter. */
function grille(items) {
  return tbl([
    ['Point contrôlé', 'Ce que l\'on vérifie concrètement', 'Cotation', 'Preuve vue'],
    ...items.map((it) => [it[0], it[1], ...COT()]),
  ], { widths: [26, 50, 12, 12] });
}

// =====================================================================
// MÉTHODE D'AUDIT D'ENTRÉE
// =====================================================================
async function audit() {
  const ch = [];
  ch.push(...cover({
    titre: 'Méthode d\'audit d\'entrée',
    sousTitre: 'Diagnostic initial de la fonction prévention — première journée du contrat',
    statut: {
      titre: 'Méthode ANDRAGOPS — outil interne',
      ton: 'info',
      texte: [
        'Ce document décrit une méthode propre à ANDRAGOPS Académie. La cotation et l\'indice de maturité sont des constructions internes : ils n\'ont aucune valeur réglementaire et ne doivent jamais être présentés comme une norme.',
        'Les points contrôlés renvoient en revanche à des obligations réelles, dont la référence exacte doit être revérifiée avant remise d\'un rapport à un client.',
      ],
    },
    meta: [
      ['Usage', 'Première journée du contrat annuel, avant toute action corrective'],
      ['Durée', 'Une journée sur site'],
      ['Livrable', 'Rapport d\'audit et feuille de route annuelle'],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
  }));

  ch.push(pageBreak(), H1('1. À quoi sert l\'audit d\'entrée'));
  ch.push(P('L\'audit d\'entrée remplit trois fonctions distinctes, et il est utile de ne pas les confondre.'));
  ch.push(P('D\'abord, il établit un état des lieux daté. C\'est la référence à laquelle on comparera la situation dans douze mois : sans point de départ documenté, il est impossible de démontrer une progression, et donc impossible de justifier la reconduction du contrat.'));
  ch.push(P('Ensuite, il hiérarchise. Une entreprise qui découvre l\'étendue de ses écarts se décourage ou se disperse. L\'audit désigne ce qui doit être traité dans les trois mois et ce qui peut attendre le second semestre.'));
  ch.push(P('Enfin, il protège le prestataire. Un écart constaté et écrit dès la première visite ne pourra pas lui être imputé plus tard.'));
  ch.push(spacer(), LEGENDE_OR());

  ch.push(H1('2. Déroulé de la journée'));
  ch.push(tbl([
    ['Séquence', 'Durée', 'Contenu'],
    ['Entretien de cadrage avec la direction', '45 min', 'Activité, effectif, organisation, historique des contrôles et des accidents, attentes exprimées, contraintes.'],
    ['Revue documentaire', '2 h', 'Document unique, plan d\'action, registres, attestations de formation, rapports de vérification, déclarations d\'accident.'],
    ['Visite des unités de travail', '2 h', 'Observation des situations réelles, comparaison avec ce que décrit le document unique, entretiens courts avec l\'encadrement de proximité et les opérateurs.'],
    ['Entretien avec le salarié compétent désigné', '45 min', 'Périmètre réel de sa mission, temps dont il dispose, formation reçue, outils utilisés, difficultés rencontrées.'],
    ['Consolidation et cotation', '1 h', 'Renseignement des grilles, calcul des scores, identification des écarts majeurs.'],
    ['Restitution à chaud', '30 min', 'Trois constats principaux, trois priorités immédiates. Le rapport complet suit sous cinq jours ouvrés.'],
  ], { widths: [30, 12, 58] }));
  ch.push(spacer(), box('Ne pas coter pendant la visite. Observer, noter les faits, coter en fin de journée sur pièces. Une cotation faite dans le couloir se discute ; une cotation adossée à une preuve ne se discute pas.', { titre: 'Règle de conduite', ton: 'info' }));

  ch.push(H1('3. Système de cotation', { pageBreakBefore: true }));
  ch.push(P('Chaque point contrôlé reçoit une note de zéro à trois. La cotation porte sur ce qui est constaté, pas sur ce qui est déclaré.'));
  ch.push(tbl([
    ['Note', 'Signification', 'Critère d\'attribution'],
    [{ t: '0', bold: true, color: C.rouge, align: CENT }, 'Absent', 'Rien n\'existe, ou ce qui existe est inexploitable.'],
    [{ t: '1', bold: true, color: C.or, align: CENT }, 'Partiel', 'Le dispositif existe mais il est incomplet, périmé ou non tracé.'],
    [{ t: '2', bold: true, color: C.bleu, align: CENT }, 'Conforme', 'L\'obligation est remplie et la preuve est disponible.'],
    [{ t: '3', bold: true, color: C.vert, align: CENT }, 'Maîtrisé', 'L\'obligation est remplie, tracée, et le dispositif est animé dans le temps.'],
    [{ t: 'NC', bold: true, align: CENT }, 'Non concerné', 'Le point ne s\'applique pas à l\'activité. Exclu du calcul.'],
  ], { widths: [10, 22, 68] }));
  ch.push(spacer());
  ch.push(H2('3.1. Calcul des scores'));
  ch.push(P('Le score d\'un domaine est le rapport entre la somme des notes obtenues et la somme des notes maximales possibles sur les seuls points concernés, exprimé en pourcentage. Un domaine comportant six points concernés est donc noté sur dix-huit.'));
  ch.push(P('L\'indice de maturité global est la moyenne pondérée des scores de domaine, selon les poids ci-dessous. La pondération traduit un jugement professionnel sur ce qui expose le plus l\'entreprise, et non une règle de droit.'));
  ch.push(tbl([
    ['Domaine', 'Poids', 'Justification du poids'],
    ['1. Évaluation des risques et document unique', { t: '25 %', align: CENT }, 'Socle de tout le dispositif et première pièce demandée en cas de contrôle.'],
    ['2. Plan d\'action de prévention', { t: '20 %', align: CENT }, 'Sans plan d\'action suivi, l\'évaluation reste un document mort.'],
    ['3. Formations et habilitations', { t: '15 %', align: CENT }, 'Écart fréquent, facile à démontrer, directement lié à la compétence des salariés.'],
    ['4. Vérifications périodiques', { t: '15 %', align: CENT }, 'Obligations à échéance, dont l\'oubli est objectivable immédiatement.'],
    ['5. Registres et documents obligatoires', { t: '10 %', align: CENT }, 'Faible coût de mise en conformité, forte visibilité en cas de contrôle.'],
    ['6. Accidents et maladies professionnelles', { t: '10 %', align: CENT }, 'Révèle la capacité réelle de l\'entreprise à apprendre de ses événements.'],
    ['7. Organisation de la prévention', { t: '5 %', align: CENT }, 'Structurant à moyen terme, moins exposant à court terme.'],
    [{ t: 'Total', bold: true, fill: C.bleuClair, color: C.navy }, { t: '100 %', bold: true, fill: C.bleuClair, color: C.navy, align: CENT },
     { t: '', fill: C.bleuClair }],
  ], { widths: [40, 12, 48] }));
  ch.push(spacer());
  ch.push(H2('3.2. Lecture de l\'indice'));
  ch.push(tbl([
    ['Indice', 'Qualification', 'Conséquence sur la feuille de route'],
    [{ t: 'Moins de 40 %', bold: true, color: C.rouge }, 'Situation critique',
      'Le premier trimestre est consacré aux seuls écarts majeurs. Aucune action de confort n\'est engagée avant leur traitement.'],
    [{ t: 'De 40 à 60 %', bold: true, color: C.or }, 'Dispositif fragile',
      'Reprise complète de l\'évaluation des risques et remise à plat du plan d\'action sur le premier semestre.'],
    [{ t: 'De 60 à 80 %', bold: true, color: C.bleu }, 'Dispositif acceptable',
      'Consolidation et mise en animation. L\'effort porte sur la traçabilité et la régularité.'],
    [{ t: 'Plus de 80 %', bold: true, color: C.vert }, 'Dispositif solide',
      'La mission se déplace vers l\'animation, l\'appui à l\'encadrement et l\'anticipation des évolutions.'],
  ], { widths: [16, 20, 64] }));

  // Grilles
  ch.push(H1('4. Grilles de diagnostic', { pageBreakBefore: true }));
  ch.push(P('Renseigner la colonne « Cotation » avec la note attribuée, et la colonne « Preuve vue » avec l\'identification du document ou du constat qui la fonde. Une cotation sans preuve n\'est pas opposable.', gris));

  ch.push(H2('Domaine 1 — Évaluation des risques et document unique'));
  ch.push(grille([
    ['Existence du document unique', 'Le document existe et il est retrouvé sans difficulté par l\'entreprise elle-même.'],
    ['Date de la dernière mise à jour', 'La date figure sur le document et elle est cohérente avec la réalité de l\'activité.'],
    ['Découpage en unités de travail', 'Le découpage correspond à l\'organisation réelle, et non à un modèle générique.'],
    ['Couverture des risques réels', 'Les risques observés pendant la visite figurent au document. Écarts relevés nommément.'],
    ['Méthode de hiérarchisation', 'Une cotation existe et permet d\'ordonner les priorités.'],
    ['Conservation des versions successives', 'Les versions antérieures sont conservées et accessibles.'],
    ['Association du personnel', 'Des traces montrent que l\'encadrement et les salariés ont été associés à l\'évaluation.'],
    ['Consultation de l\'instance représentative', 'Le document unique et ses mises à jour ont été soumis à l\'instance compétente.'],
  ]));

  ch.push(H2('Domaine 2 — Plan d\'action de prévention', { before: 240 }));
  ch.push(grille([
    ['Existence d\'un plan d\'action', 'Un document distinct liste les actions retenues, et non de simples intentions.'],
    ['Lien avec l\'évaluation', 'Chaque action se rattache à un risque identifié au document unique.'],
    ['Responsables désignés', 'Chaque action porte un nom, et pas seulement un service.'],
    ['Échéances', 'Chaque action porte une date. Les dates dépassées sont identifiées.'],
    ['Moyens affectés', 'Les actions engageant une dépense sont chiffrées et arbitrées.'],
    ['Suivi de l\'avancement', 'L\'état d\'avancement est mis à jour, avec une trace des revues.'],
    ['Forme attendue selon l\'effectif', 'La forme du plan d\'action correspond à celle exigée pour la taille de l\'entreprise.'],
  ]));

  ch.push(H2('Domaine 3 — Formations et habilitations', { before: 240, pageBreakBefore: true }));
  ch.push(grille([
    ['Tableau de suivi des formations', 'Un tableau nominatif existe, tenu à jour, avec les échéances de recyclage.'],
    ['Sauveteurs secouristes du travail', 'Nombre de titulaires à jour, répartition par équipe et par horaire.'],
    ['Formation à la sécurité au poste', 'Les salariés ont reçu une formation à leur poste, avec une trace.'],
    ['Accueil des nouveaux arrivants et des intérimaires', 'Un dispositif d\'accueil sécurité existe et laisse une trace individuelle.'],
    ['Habilitations spécifiques', 'Habilitations électriques, conduite d\'équipements, travail en hauteur : à jour et adaptées aux tâches réellement confiées.'],
    ['Équipiers de première intervention et guides-files', 'Personnel désigné, formé, et présent sur chaque plage horaire.'],
    ['Formation du salarié compétent désigné', 'La personne désignée a reçu une formation lui permettant de tenir la mission.'],
  ]));

  ch.push(H2('Domaine 4 — Vérifications périodiques', { before: 240 }));
  ch.push(grille([
    ['Inventaire des équipements soumis à vérification', 'Un inventaire existe et couvre l\'ensemble du parc.'],
    ['Échéancier des vérifications', 'Un échéancier permet d\'anticiper. Les échéances dépassées sont identifiées.'],
    ['Rapports de vérification disponibles', 'Les rapports sont classés et retrouvés dans un délai raisonnable.'],
    ['Traitement des observations', 'Les réserves formulées par les vérificateurs ont été levées, avec une trace.'],
    ['Installations électriques', 'Vérification périodique réalisée, observations traitées.'],
    ['Moyens de secours contre l\'incendie', 'Extincteurs, désenfumage, alarme, éclairage de sécurité : vérifiés et fonctionnels.'],
  ]));

  ch.push(H2('Domaine 5 — Registres et documents obligatoires', { before: 240, pageBreakBefore: true }));
  ch.push(grille([
    ['Registre des accidents du travail bénins', 'Existence, conditions de tenue, autorisation le cas échéant.'],
    ['Registre de sécurité', 'Tenu, à jour, contient les rapports et les comptes rendus d\'exercice.'],
    ['Registre des dangers graves et imminents', 'Existence et connaissance de son usage par les représentants du personnel.'],
    ['Affichages obligatoires', 'Consignes, numéros d\'urgence, plans d\'évacuation, coordonnées de l\'inspection du travail et du service de santé au travail.'],
    ['Fiches de données de sécurité', 'Disponibles pour tous les produits présents, à jour, accessibles aux salariés concernés.'],
    ['Notices de poste pour les produits dangereux', 'Établies pour les postes exposés.'],
  ]));

  ch.push(H2('Domaine 6 — Accidents du travail et maladies professionnelles', { before: 240 }));
  ch.push(grille([
    ['Historique des trois dernières années', 'Nombre, nature, sièges des lésions, arrêts, taux de fréquence et de gravité si calculés.'],
    ['Analyse des accidents survenus', 'Chaque accident a fait l\'objet d\'une analyse écrite dépassant le constat des faits.'],
    ['Méthode d\'analyse employée', 'Une méthode structurée est utilisée, l\'arbre des causes ou équivalent.'],
    ['Remontée des presqu\'accidents', 'Un dispositif de signalement existe et produit effectivement des remontées.'],
    ['Actions correctives issues des analyses', 'Les mesures décidées après un accident ont été mises en œuvre et vérifiées.'],
    ['Reprise dans le document unique', 'Les enseignements des accidents ont modifié l\'évaluation des risques.'],
  ]));

  ch.push(H2('Domaine 7 — Organisation de la prévention', { before: 240, pageBreakBefore: true }));
  ch.push(grille([
    ['Désignation du salarié compétent', 'Désignation écrite, périmètre défini, temps identifié pour l\'exercer.'],
    ['Adhésion au service de prévention et de santé au travail', 'Adhésion à jour, suivi médical assuré, échanges effectifs.'],
    ['Fonctionnement de l\'instance représentative', 'Réunions tenues, sujets de santé et de sécurité effectivement traités, procès-verbaux disponibles.'],
    ['Exercices d\'évacuation', 'Périodicité respectée, comptes rendus établis, écarts exploités.'],
    ['Coactivité et entreprises extérieures', 'Plans de prévention et protocoles de sécurité établis quand ils sont requis.'],
    ['Consignes en cas d\'urgence', 'Consignes écrites, connues des salariés, testées.'],
  ]));

  ch.push(H1('5. Synthèse et feuille de route', { pageBreakBefore: true }));
  ch.push(H2('5.1. Tableau de synthèse'));
  ch.push(tbl([
    ['Domaine', 'Poids', 'Points cotés', 'Score obtenu', 'Score pondéré'],
    ['1. Évaluation des risques et document unique', { t: '25 %', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }],
    ['2. Plan d\'action de prévention', { t: '20 %', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }],
    ['3. Formations et habilitations', { t: '15 %', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }],
    ['4. Vérifications périodiques', { t: '15 %', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }],
    ['5. Registres et documents obligatoires', { t: '10 %', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }],
    ['6. Accidents et maladies professionnelles', { t: '10 %', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }],
    ['7. Organisation de la prévention', { t: '5 %', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }, { t: '', align: CENT }],
    [{ t: 'Indice de maturité global', bold: true, fill: C.bleuClair, color: C.navy }, { t: '100 %', fill: C.bleuClair, align: CENT },
     { t: '', fill: C.bleuClair }, { t: '', fill: C.bleuClair }, { t: '', fill: C.bleuClair }],
  ], { widths: [42, 12, 14, 16, 16] }));

  ch.push(H2('5.2. Structure du rapport remis au client'));
  ch.push(P('Le rapport reste court. Un document de quarante pages ne se lit pas et ne déclenche aucune action.'));
  ch.push(tbl([
    ['Partie', 'Contenu', 'Volume'],
    ['Synthèse pour la direction', 'Indice global, trois constats majeurs, trois priorités, engagement de l\'entreprise attendu.', '1 page'],
    ['Résultats par domaine', 'Score, écarts constatés, preuves examinées.', '2 à 3 pages'],
    ['Écarts majeurs', 'Un écart par fiche : constat, risque, mesure proposée, délai, responsable suggéré.', '1 fiche par écart'],
    ['Feuille de route annuelle', 'Répartition des actions sur les douze visites, avec les échéances réglementaires connues.', '1 page'],
    ['Annexes', 'Grilles cotées, liste des documents examinés, liste des personnes rencontrées.', 'Variable'],
  ], { widths: [26, 58, 16] }));
  ch.push(spacer(), box([
    'Séparer dans le rapport ce qui relève d\'une obligation légale et ce qui relève d\'une recommandation ANDRAGOPS. Le client doit pouvoir distinguer ce qu\'il risque de ce qu\'il gagne.',
    'Toute préconisation portant sur une action de formation est accompagnée de la mention que le client reste libre du choix du prestataire.',
  ], { titre: 'Deux règles de rédaction du rapport', ton: 'alerte' }));

  ch.push(H1('6. Ce que l\'audit d\'entrée n\'est pas'));
  ch.push(LI('Ce n\'est pas un contrôle de conformité opposable. Nous ne délivrons aucune attestation de conformité.'));
  ch.push(LI('Ce n\'est pas une évaluation des risques. L\'audit constate l\'état de l\'évaluation existante ; il ne la remplace pas.'));
  ch.push(LI('Ce n\'est pas un diagnostic exhaustif. Il porte sur ce qui a pu être vu et vérifié en une journée, et le rapport le précise.'));
  ch.push(LI('Ce n\'est pas un transfert de responsabilité. L\'employeur reste seul débiteur de ses obligations.'));

  return writeDoc({ file: `${OUT}/09-Methode-audit-entree.docx`, sujet: 'Méthode d\'audit d\'entrée', children: ch });
}

// =====================================================================
// FORMATION DU SALARIÉ COMPÉTENT
// =====================================================================
async function formation() {
  const ch = [];
  ch.push(...cover({
    titre: 'Salarié compétent en prévention des risques professionnels',
    sousTitre: 'Programme de formation — trois jours, vingt-et-une heures',
    statut: {
      titre: 'Projet de programme — mentions à compléter avant publication',
      ton: 'alerte',
      texte: [
        'Ce programme est un projet. Avant toute publication ou diffusion, les mentions exigées au titre de la certification Qualiopi doivent être renseignées : tarifs, délais d\'accès, indicateurs de résultats, modalités d\'inscription.',
        'La base légale de la désignation du salarié compétent et le régime de sa formation doivent être revérifiés sur Légifrance : la désignation est une obligation de l\'employeur, mais les modalités de formation de la personne désignée n\'ont pas pu être confirmées.',
      ],
    },
    meta: [
      ['Organisme', `${E.raison} — déclaration d'activité n° ${E.nda}`],
      ['Certification', `Qualiopi ${E.qualiopi} au titre des actions de formation`],
      ['Durée', 'Trois jours, soit vingt-et-une heures'],
      ['Effectif', 'De quatre à dix participants'],
      ['Modalité', 'Présentiel, en intra-entreprise ou en inter-entreprises'],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
  }));

  ch.push(pageBreak(), H1('1. Pourquoi cette formation'));
  ch.push(P('L\'employeur doit désigner un ou plusieurs salariés compétents pour s\'occuper des activités de protection et de prévention des risques professionnels. Dans les entreprises de vingt à cent cinquante salariés, cette désignation est souvent purement formelle : une personne est nommée, sans temps dédié, sans méthode et sans outils. Elle découvre l\'étendue de la mission le jour où on lui demande de mettre à jour le document unique.'));
  ch.push(P('Cette formation donne à la personne désignée ce que la désignation ne lui apporte pas : une compréhension du cadre, une méthode d\'évaluation des risques, et des outils utilisables dès le retour dans l\'entreprise.'));
  ch.push(spacer(), MENTION_VERIF());

  ch.push(H1('2. Public, prérequis et modalités'));
  ch.push(tbl([
    [{ t: 'Public visé', bold: true, color: C.navy, fill: C.bleuClair },
      'Salarié désigné ou en cours de désignation comme salarié compétent. Responsable qualité, responsable de production, responsable des ressources humaines ou assistant de direction à qui la fonction est confiée.'],
    [{ t: 'Prérequis', bold: true, color: C.navy, fill: C.bleuClair },
      'Aucun prérequis technique. Une connaissance de l\'organisation et des métiers de l\'entreprise est nécessaire.'],
    [{ t: 'Durée', bold: true, color: C.navy, fill: C.bleuClair },
      'Vingt-et-une heures réparties sur trois jours. Un format de deux jours est proposé pour les entreprises de moins de cinquante salariés.'],
    [{ t: 'Effectif', bold: true, color: C.navy, fill: C.bleuClair }, 'De quatre à dix participants.'],
    [{ t: 'Modalités', bold: true, color: C.navy, fill: C.bleuClair },
      'Présentiel. En intra-entreprise, les travaux pratiques portent sur les situations de travail réelles du client.'],
    [{ t: 'Accessibilité', bold: true, color: C.navy, fill: C.bleuClair },
      `Référent handicap : ${E.associes[2][0]}. Toute situation particulière est étudiée avant l'inscription pour définir les adaptations nécessaires.`],
    [{ t: 'Tarif', bold: true, color: C.navy, fill: C.bleuClair }, f('tarif intra et tarif inter — à arrêter').t],
    [{ t: 'Délai d\'accès', bold: true, color: C.navy, fill: C.bleuClair }, f('délai entre la demande et l\'entrée en formation').t],
  ], { widths: [22, 78], header: false, zebra: false }));

  ch.push(H1('3. Objectifs pédagogiques'));
  ch.push(P('À l\'issue de la formation, le participant est capable de :'));
  ch.push(LI('situer sa mission de salarié compétent dans le cadre des obligations de l\'employeur, et en délimiter le périmètre ;'));
  ch.push(LI('conduire une évaluation des risques par unité de travail et en transcrire les résultats ;'));
  ch.push(LI('construire un plan d\'action hiérarchisé, avec des responsables et des échéances ;'));
  ch.push(LI('analyser un accident ou un presqu\'accident au moyen d\'une méthode structurée ;'));
  ch.push(LI('tenir le calendrier des obligations à échéance : formations, vérifications, exercices, registres ;'));
  ch.push(LI('animer une causerie de sécurité auprès d\'une équipe ;'));
  ch.push(LI('préparer les pièces attendues lors d\'un contrôle et dialoguer avec les interlocuteurs de la prévention.'));

  ch.push(H1('4. Programme', { pageBreakBefore: true }));

  ch.push(H2('Jour 1 — Le cadre et l\'évaluation des risques'));
  ch.push(tbl([
    ['Séquence', 'Durée', 'Contenu', 'Méthode'],
    ['Accueil et positionnement', '45 min', 'Attentes, situation de chaque participant, état de son dispositif interne.', 'Tour de table structuré'],
    ['Les obligations de l\'employeur', '1 h 30', 'Principes généraux de prévention, obligation d\'évaluation, articulation entre les acteurs internes et externes.', 'Exposé et échanges'],
    ['La mission du salarié compétent', '1 h', 'Nature de la désignation, périmètre, limites, moyens à demander à l\'employeur, articulation avec l\'intervenant extérieur.', 'Exposé et étude de cas'],
    ['Danger, risque, exposition', '1 h', 'Vocabulaire opérationnel. Distinguer le danger de la situation dangereuse et du dommage.', 'Exercices d\'application'],
    ['Découper l\'entreprise en unités de travail', '1 h 30', 'Critères de découpage, pièges du découpage calqué sur l\'organigramme.', 'Travail sur le cas de l\'entreprise'],
    ['Identifier et coter les risques', '2 h', 'Méthode d\'identification sur le terrain, cotation, hiérarchisation.', 'Travaux pratiques en sous-groupes'],
  ], { widths: [26, 10, 44, 20] }));

  ch.push(H2('Jour 2 — Le plan d\'action et l\'analyse des événements', { before: 240 }));
  ch.push(tbl([
    ['Séquence', 'Durée', 'Contenu', 'Méthode'],
    ['Retour sur le jour 1', '30 min', 'Reprise des travaux, questions restées ouvertes.', 'Échanges'],
    ['Transcrire l\'évaluation', '1 h 30', 'Contenu attendu du document unique, forme, mises à jour, conservation des versions, consultation de l\'instance.', 'Exposé et analyse de documents réels'],
    ['Construire le plan d\'action', '2 h', 'Passer du risque coté à l\'action décidée. Responsables, échéances, moyens, suivi.', 'Travaux pratiques'],
    ['Analyser un accident', '2 h', 'Recueil des faits, arbre des causes, distinction entre cause immédiate et cause profonde.', 'Étude de cas en sous-groupes'],
    ['Les presqu\'accidents', '1 h', 'Mettre en place un dispositif de remontée qui fonctionne, et traiter ce qui remonte.', 'Exposé et retours d\'expérience'],
  ], { widths: [26, 10, 44, 20] }));

  ch.push(H2('Jour 3 — Animer, suivre, rendre compte', { before: 240, pageBreakBefore: true }));
  ch.push(tbl([
    ['Séquence', 'Durée', 'Contenu', 'Méthode'],
    ['Le calendrier des obligations à échéance', '1 h 30', 'Formations et recyclages, vérifications périodiques, exercices d\'évacuation, registres. Construction d\'un échéancier annuel.', 'Travaux pratiques sur outil'],
    ['Animer une causerie de sécurité', '2 h', 'Choisir le sujet, préparer, conduire, tracer. Chaque participant anime une séquence courte.', 'Mises en situation'],
    ['Accueil sécurité et formation au poste', '1 h', 'Construire un accueil qui laisse une trace individuelle exploitable.', 'Exposé et modèles'],
    ['Préparer un contrôle', '1 h 30', 'Pièces attendues, organisation du classement, conduite à tenir pendant la visite.', 'Simulation'],
    ['Évaluation et plan de progrès individuel', '1 h', 'Évaluation des acquis, puis formalisation par chacun de ses trois premières actions au retour.', 'Évaluation écrite et engagement'],
  ], { widths: [26, 10, 44, 20] }));

  ch.push(H1('5. Évaluation et suivi'));
  ch.push(tbl([
    ['Temps', 'Objet', 'Outil'],
    ['Avant la formation', 'Recueil du besoin et du niveau de départ', 'Questionnaire de positionnement'],
    ['Pendant la formation', 'Vérification progressive des acquis', 'Exercices d\'application corrigés en séance'],
    ['En fin de formation', 'Évaluation des acquis au regard des objectifs', 'Évaluation écrite et mise en situation'],
    ['En fin de formation', 'Appréciation de la prestation', 'Questionnaire de satisfaction'],
    ['Après la formation', 'Mesure de la mise en œuvre effective', 'Point à distance, ' + f('délai').t],
  ], { widths: [22, 42, 36] }));
  ch.push(spacer());
  ch.push(H2('5.1. Sanction de la formation'));
  ch.push(P('Une attestation de fin de formation est remise à chaque participant, mentionnant les objectifs, la durée, la nature de l\'action et les résultats de l\'évaluation des acquis. La formation ne délivre pas de certification enregistrée.'));

  ch.push(H1('6. Articulation avec la mission de préventeur à temps partagé'));
  ch.push(P('Cette formation et l\'abonnement mensuel se renforcent, mais ils ne sont pas liés.'));
  ch.push(spacer(), box(POSITIONNEMENT, { titre: 'Rappel du positionnement', ton: 'or' }));
  ch.push(spacer());
  ch.push(P('Un salarié compétent formé rend la mission d\'appui nettement plus efficace : le travail mensuel se fait avec un interlocuteur qui comprend les enjeux, et non avec une personne à qui il faut tout réexpliquer. Inversement, une formation suivie sans appui ultérieur produit souvent un enthousiasme de trois semaines.'));
  ch.push(spacer(), box('La formation est proposée séparément et peut être suivie sans souscrire l\'abonnement. Le client reste libre du choix de son prestataire de formation, y compris lorsque la préconisation provient de notre mission de conseil.', { titre: 'Règle déontologique appliquée', ton: 'alerte' }));

  ch.push(H1('7. Mentions à compléter avant publication'));
  ch.push(P('La certification Qualiopi impose de rendre publiques certaines informations. Elles doivent être renseignées avant toute diffusion du programme.', gris));
  ch.push(tbl([
    ['Mention', 'État'],
    ['Tarif intra-entreprise et tarif inter-entreprises', f('à arrêter').t],
    ['Délai d\'accès entre la demande et l\'entrée en formation', f('à arrêter').t],
    ['Modalités d\'inscription et pièces à fournir', f('à rédiger').t],
    ['Indicateurs de résultats : taux de satisfaction, nombre de participants', f('disponible après la première session').t],
    ['Modalités d\'accueil des personnes en situation de handicap', `Référent : ${E.associes[2][0]} — procédure à formaliser`],
    ['Conditions générales de vente et règlement intérieur de la formation', f('à joindre').t],
    ['Possibilités de financement mobilisables', f('à instruire auprès de l\'opérateur de compétences concerné').t],
  ], { widths: [58, 42] }));

  return writeDoc({ file: `${OUT}/12-Formation-salarie-competent.docx`, sujet: 'Formation salarié compétent', children: ch });
}

(async () => { await audit(); await formation(); })().catch((e) => { console.error('ECHEC', e); process.exit(1); });
