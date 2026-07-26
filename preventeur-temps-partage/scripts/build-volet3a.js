/**
 * build-volet3a.js — Volet 3 : offre packagée (§9-2) et contrat annuel type (§9-3).
 * Documents commerciaux : diffusion interdite avant obtention du récépissé d'enregistrement.
 */
const H = require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/helpers');
const { P, LI, H1, H2, H3, B, N, tbl, box, spacer, pageBreak, cover, writeDoc, C, AlignmentType } = H;
const { E, DATE_DOC, F, f, MENTION_VERIF, MENTION_PROJET, LEGENDE_OR, DEONTO, POSITIONNEMENT } =
  require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/data');

const OUT = '/home/user/operation-bouclier/preventeur-temps-partage';
const gris = { color: C.gris, italics: true, size: H.SZ.petit };
const ROUGE = (t) => ({ t, color: C.rouge, bold: true });

// Les trois formules. Prix issus du cadrage projet (500 à 900 € HT par mois selon la taille).
const FORMULES = [
  { nom: 'ESSENTIEL', cible: 'De 20 à 49 salariés', prix: 500, jours: 12 },
  { nom: 'RENFORCÉ', cible: 'De 50 à 99 salariés', prix: 700, jours: 12 },
  { nom: 'INTÉGRAL', cible: 'De 100 à 150 salariés', prix: 900, jours: 12 },
];
const eur = (n) => n.toLocaleString('fr-FR') + ' € HT';

// =====================================================================
// OFFRE PACKAGÉE
// =====================================================================
async function offre() {
  const ch = [];
  ch.push(...cover({
    titre: 'Le préventeur à temps partagé',
    sousTitre: 'Une fonction de prévention dans votre entreprise, un jour par mois, sous contrat annuel',
    statut: {
      titre: 'Projet — diffusion interdite en l\'état',
      ton: 'alerte',
      texte: [
        'Ce document est une maquette de travail. Il ne doit pas être remis à un prospect avant l\'obtention du récépissé d\'enregistrement de Damien LEMORT comme intervenant en prévention des risques professionnels.',
        'Les mentions en rouge sont à compléter ou à confirmer. Les montants de sanction et les dispositifs de financement n\'ont pas pu être revérifiés et sont volontairement laissés en attente.',
      ],
    },
    meta: [
      ['Prestataire', `${E.raison} — ${E.adresse}`],
      ['Contact', `${E.tel} — ${E.mail} — ${E.web}`],
      ['Cible', 'Entreprises de 20 à 150 salariés sans service dédié à la santé et à la sécurité'],
      ['Engagement', 'Contrat annuel, une journée par mois sur site'],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
  }));

  // 1. Constat
  ch.push(pageBreak(), H1('1. Le problème que nous traitons'));
  ch.push(P('Une entreprise de vingt à cent cinquante salariés porte les mêmes obligations de prévention qu\'un grand groupe. Elle doit évaluer les risques, tenir son document unique à jour, construire un plan d\'action, suivre les vérifications périodiques et les recyclages, organiser les exercices d\'évacuation, et rendre des comptes en cas de contrôle.'));
  ch.push(P('Elle n\'a pourtant ni préventeur, ni service santé et sécurité, ni budget pour un poste à temps plein. La fonction se retrouve confiée à un responsable de production, à un responsable qualité ou à l\'assistante de direction, en plus de leur travail. Le résultat est presque toujours le même : un document unique figé depuis plusieurs années, un plan d\'action jamais suivi, et un dirigeant qui découvre l\'étendue du sujet le jour où l\'inspection du travail se présente.'));
  ch.push(P('L\'alternative habituelle est le recours ponctuel à un consultant pour refaire le document unique. Le livrable est propre, il est facturé, et il redevient obsolète en dix-huit mois parce que personne ne le fait vivre.'));

  // 2. Principe
  ch.push(H1('2. Notre réponse : une fonction, pas une prestation ponctuelle'));
  ch.push(P('Nous n\'intervenons pas pour produire un document, mais pour tenir une fonction dans la durée. Une journée par mois, sur site, pendant un an, reconductible.'));
  ch.push(P('Cette régularité change la nature de la prestation. Un consultant qui passe une fois produit un état des lieux. Un intervenant qui revient chaque mois installe une routine : le plan d\'action avance entre deux visites, les événements sont analysés quand ils se produisent, les échéances réglementaires sont anticipées, et l\'encadrement finit par s\'approprier le sujet.'));
  ch.push(spacer(), LEGENDE_OR());

  // 3. Positionnement légal
  ch.push(H1('3. Notre place exacte au regard de la loi', { pageBreakBefore: true }));
  ch.push(P('L\'article L.4644-1 du Code du travail organise une hiérarchie que nous respectons strictement. L\'employeur désigne d\'abord un ou plusieurs salariés compétents en interne pour s\'occuper des activités de protection et de prévention. Ce n\'est qu\'à défaut de compétence interne qu\'il peut faire appel, après avis du comité social et économique, à un intervenant extérieur enregistré.'));
  ch.push(spacer());
  ch.push(box(POSITIONNEMENT, { titre: 'Notre positionnement', ton: 'or' }));
  ch.push(spacer());
  ch.push(P('Nous ne remplaçons donc pas votre salarié compétent : nous le formons, nous l\'outillons, nous auditons son dispositif, et nous prenons en charge ce qu\'il ne peut pas traiter seul. Là où aucune compétence interne n\'existe, nous intervenons comme intervenant en prévention des risques professionnels externe.'));
  ch.push(spacer());
  ch.push(tbl([
    ['Étape', 'Qui la porte', 'Nature'],
    ['Désignation d\'un ou plusieurs salariés compétents', 'L\'employeur', { t: 'OBLIGATION', bold: true, color: C.navy }],
    ['Avis du comité social et économique avant le recours à un intervenant extérieur', 'L\'employeur',
      { t: 'OBLIGATION', bold: true, color: C.navy }],
    ['Formation du salarié compétent désigné', 'ANDRAGOPS Académie', { t: 'RECOMMANDATION', bold: true, color: C.bleu }],
    ['Mission d\'intervenant en prévention des risques professionnels externe', 'ANDRAGOPS Académie',
      { t: 'RECOMMANDATION', bold: true, color: C.bleu }],
  ], { widths: [50, 26, 24] }));
  ch.push(spacer(), box([
    'L\'avis du comité social et économique est un préalable légal au recours à un intervenant extérieur. Nous ne signons pas de contrat avant que cet avis ait été recueilli, et nous fournissons une note explicative destinée à l\'instance.',
    'Le recours à un intervenant extérieur ne transfère pas la responsabilité de l\'employeur en matière de santé et de sécurité. Nous ne prétendons pas le contraire, et le contrat le dit expressément.',
  ], { titre: 'Deux points sur lesquels nous ne transigeons pas', ton: 'alerte' }));

  // 4. Formules
  ch.push(H1('4. Les trois formules', { pageBreakBefore: true }));
  ch.push(tbl([
    ['', ...FORMULES.map((x) => ({ t: x.nom, bold: true, fill: C.navy, color: C.blanc, align: AlignmentType.CENTER }))],
    ['Effectif visé', ...FORMULES.map((x) => ({ t: x.cible, align: AlignmentType.CENTER }))],
    ['Journées sur site par an', ...FORMULES.map((x) => ({ t: String(x.jours), align: AlignmentType.CENTER }))],
    ['Prix mensuel', ...FORMULES.map((x) => ({ t: eur(x.prix), bold: true, color: C.navy, align: AlignmentType.CENTER }))],
    ['Valeur annuelle', ...FORMULES.map((x) => ({ t: eur(x.prix * 12), bold: true, color: C.navy, align: AlignmentType.CENTER }))],
    ['Mise à jour du document unique et du plan d\'action', ...FORMULES.map(() => ({ t: 'Inclus', align: AlignmentType.CENTER }))],
    ['Analyse des accidents et des presqu\'accidents', ...FORMULES.map(() => ({ t: 'Inclus', align: AlignmentType.CENTER }))],
    ['Animation des causeries sécurité', ...FORMULES.map(() => ({ t: 'Inclus', align: AlignmentType.CENTER }))],
    ['Suivi du calendrier réglementaire', ...FORMULES.map(() => ({ t: 'Inclus', align: AlignmentType.CENTER }))],
    ['Préparation des contrôles', ...FORMULES.map(() => ({ t: 'Inclus', align: AlignmentType.CENTER }))],
    ['Appui au salarié compétent désigné', ...FORMULES.map(() => ({ t: 'Inclus', align: AlignmentType.CENTER }))],
    ['Interface avec le comité social et économique', { t: 'Sur demande', align: AlignmentType.CENTER },
      { t: 'Inclus', align: AlignmentType.CENTER }, { t: 'Inclus', align: AlignmentType.CENTER }],
    ['Exercice d\'évacuation accompagné', { t: 'Un par an', align: AlignmentType.CENTER },
      { t: 'Un par an', align: AlignmentType.CENTER }, { t: 'Deux par an', align: AlignmentType.CENTER }],
    ['Assistance téléphonique entre deux visites', { t: 'Sous 48 h', align: AlignmentType.CENTER },
      { t: 'Sous 24 h', align: AlignmentType.CENTER }, { t: 'Sous 24 h', align: AlignmentType.CENTER }],
    ['Revue annuelle avec la direction', ...FORMULES.map(() => ({ t: 'Inclus', align: AlignmentType.CENTER }))],
  ], { widths: [40, 20, 20, 20] }));
  ch.push(spacer(), box([
    'Les prix sont exprimés hors taxes. Le régime de taxe sur la valeur ajoutée applicable à une prestation de conseil en prévention reste à confirmer auprès du cabinet comptable : l\'exonération dont bénéficient les actions de formation professionnelle ne s\'étend pas nécessairement au conseil.',
    'Aucune mention de taxe sur la valeur ajoutée ne doit figurer sur un devis avant cette confirmation.',
  ], { titre: 'Régime fiscal — à confirmer avant tout devis', ton: 'alerte' }));

  // 5. Contenu de la journée + cycle annuel
  ch.push(H1('5. À quoi ressemble la journée mensuelle', { pageBreakBefore: true }));
  ch.push(P('La journée n\'est pas une visite de courtoisie. Elle suit une trame stable, ce qui permet à l\'entreprise de s\'organiser et à l\'intervention d\'être productive dès la première heure.'));
  ch.push(tbl([
    ['Séquence', 'Durée indicative', 'Contenu'],
    ['Point d\'ouverture avec la direction ou le salarié compétent', '30 minutes',
      'Événements du mois, avancement des actions engagées, sujets à traiter dans la journée.'],
    ['Terrain', '2 heures',
      'Observation des situations de travail, échanges avec les opérateurs et l\'encadrement de proximité, relevé des écarts.'],
    ['Travail documentaire', '2 heures',
      'Mise à jour du document unique et du plan d\'action, analyse des événements survenus, tenue des registres, préparation des échéances.'],
    ['Animation', '45 minutes',
      'Causerie ou quart d\'heure sécurité avec une équipe, sur un thème issu des constats du mois.'],
    ['Point de clôture', '30 minutes',
      'Restitution des constats, actions décidées, responsables et échéances. Remise du relevé de visite.'],
  ], { widths: [34, 16, 50] }));
  ch.push(spacer());
  ch.push(H2('5.1. Le cycle sur douze mois'));
  ch.push(P('Chaque mois porte un thème dominant, en plus du traitement courant. Le cycle garantit qu\'aucune obligation ne reste en dehors du champ sur l\'année.'));
  ch.push(tbl([
    ['Mois', 'Thème dominant de la visite'],
    ['1', 'Audit d\'entrée : état des lieux complet, hiérarchisation des écarts, feuille de route annuelle.'],
    ['2', 'Reprise de l\'évaluation des risques par unité de travail, première tranche.'],
    ['3', 'Reprise de l\'évaluation des risques, seconde tranche, et consolidation du plan d\'action.'],
    ['4', 'Vérifications périodiques et registres : inventaire des échéances, mise en conformité du suivi.'],
    ['5', 'Risque incendie et organisation des secours : moyens, équipiers, signalétique, consignes.'],
    ['6', 'Exercice d\'évacuation : préparation, conduite, évaluation, plan d\'amélioration.'],
    ['7', 'Accueil sécurité des nouveaux arrivants et des intérimaires, formation au poste.'],
    ['8', 'Risques liés à l\'activité physique : analyse des postes les plus exposés.'],
    ['9', 'Analyse des accidents et des presqu\'accidents de l\'année, arbre des causes sur un cas.'],
    ['10', 'Entreprises extérieures et coactivité : plans de prévention, protocoles de sécurité.'],
    ['11', 'Préparation à un contrôle : revue des pièces exigibles, simulation de la demande.'],
    ['12', 'Revue annuelle avec la direction : bilan, indicateurs, plan d\'action de l\'année suivante.'],
  ], { widths: [10, 90] }));
  ch.push(spacer(), box('Le cycle est un cadre, pas un carcan. Un accident, un projet d\'aménagement ou une visite de l\'inspection du travail réordonne les priorités du mois concerné.', { titre: 'Adaptation', ton: 'info' }));

  // 6. Engagements de service
  ch.push(H1('6. Nos engagements de service', { pageBreakBefore: true }));
  ch.push(tbl([
    ['Engagement', 'Contenu'],
    ['Régularité', 'Douze journées sur site par an, planifiées à l\'avance sur un calendrier annuel remis à la signature.'],
    ['Interlocuteur unique', 'Le même intervenant sur toute la durée du contrat, sauf empêchement durable. Dans ce cas, remplacement par un intervenant présenté au client.'],
    ['Relevé de visite', 'Remis en fin de journée, ou transmis dans les cinq jours ouvrés : constats, actions décidées, responsables, échéances.'],
    ['Document unique', 'Tenu à jour à chaque visite. Chaque version est conservée et horodatée, l\'historique reste accessible.'],
    ['Assistance entre deux visites', 'Réponse par téléphone ou par courriel dans le délai prévu à la formule souscrite.'],
    ['Événement grave', 'Intervention en urgence à la demande du client, en sus des journées prévues, sur devis distinct.'],
    ['Confidentialité', 'Aucune donnée de l\'entreprise n\'est communiquée à un tiers sans autorisation écrite.'],
    ['Revue annuelle', 'Bilan chiffré présenté à la direction deux mois avant l\'échéance du contrat.'],
  ], { widths: [26, 74] }));

  // 7. Limites
  ch.push(H1('7. Ce que la prestation ne couvre pas'));
  ch.push(P('Dire ce qui n\'est pas inclus évite le malentendu à la troisième visite.'));
  ch.push(LI('La substitution à l\'employeur dans ses obligations. La responsabilité de la santé et de la sécurité des salariés reste la sienne.'));
  ch.push(LI('Les missions relevant du service de prévention et de santé au travail auquel l\'entreprise adhère, en particulier le suivi médical individuel.'));
  ch.push(LI('Les vérifications périodiques réglementaires elles-mêmes, qui relèvent d\'organismes agréés. Nous en assurons le suivi, pas la réalisation.'));
  ch.push(LI('Les mesures d\'exposition et les prélèvements exigeant un laboratoire accrédité.'));
  ch.push(LI('Les actions de formation, qui font l\'objet de conventions distinctes et d\'un choix libre du prestataire.'));
  ch.push(LI('La représentation de l\'entreprise devant une juridiction ou une autorité de contrôle.'));

  // 8. Produit complémentaire
  ch.push(H1('8. Le complément naturel : former votre salarié compétent'));
  ch.push(P('La désignation d\'un ou plusieurs salariés compétents est une obligation qui pèse sur l\'employeur. Elle est souvent remplie sur le papier, par une désignation formelle, sans que la personne désignée ait reçu la moindre formation ni le moindre outil.'));
  ch.push(P('Nous proposons une formation dédiée, décrite dans un document distinct. Elle a deux effets : elle sécurise l\'employeur sur le respect de son obligation, et elle rend la mission d\'appui beaucoup plus efficace, puisque l\'interlocuteur sait de quoi il est question.'));

  // 9. Déontologie
  ch.push(H1('9. Notre règle sur les conflits d\'intérêts'));
  ch.push(P('Nous vendons du conseil en prévention et des actions de formation. Une préconisation issue de la mission de conseil peut donc porter sur une prestation que nous commercialisons. La réglementation ne l\'interdit pas ; nous considérons néanmoins que la situation doit être encadrée par écrit.'));
  DEONTO.forEach((r) => ch.push(LI(r)));
  ch.push(spacer(), box('Toute préconisation de formation figurant dans un rapport est accompagnée de la mention suivante : le client reste entièrement libre du choix du prestataire chargé de la mettre en œuvre.', { titre: 'Mention portée dans chaque rapport', ton: 'or' }));

  // 10. À confirmer
  ch.push(H1('10. Éléments non confirmés à ce jour', { pageBreakBefore: true }));
  ch.push(P('Ces points ne doivent pas être avancés devant un prospect avant vérification sur source officielle.', gris));
  ch.push(tbl([
    ['Élément', 'Où le vérifier', 'Conséquence si l\'on écrit sans vérifier'],
    [ROUGE('Montant des sanctions en cas de document unique absent ou non mis à jour'), 'Légifrance, code du travail et code pénal',
      'Un chiffre erroné dans un argumentaire détruit la crédibilité et peut être qualifié de pratique commerciale trompeuse.'],
    [ROUGE('Montants, taux et plafonds des subventions de prévention'), 'Assurance Maladie – Risques professionnels, Carsat Alsace-Moselle',
      'Une aide annoncée puis refusée engage notre responsabilité auprès du client.'],
    [ROUGE('Éligibilité d\'une mission d\'intervenant au financement Carsat'), 'Carsat Alsace-Moselle',
      'C\'est l\'argument financier central de l\'offre. Il ne peut pas reposer sur une inférence.'],
    [ROUGE('Régime de taxe sur la valeur ajoutée du conseil en prévention'), 'Cabinet comptable, documentation fiscale officielle',
      'Une facturation erronée se régularise à nos frais.'],
    [ROUGE('État en vigueur des articles cités'), 'Légifrance',
      'Un décret du 29 juillet 2025 relatif à l\'enregistrement des intervenants a été repéré sans pouvoir être lu.'],
  ], { widths: [30, 26, 44] }));

  return writeDoc({ file: `${OUT}/06-Offre-Preventeur-temps-partage.docx`, sujet: 'Offre Préventeur à temps partagé', children: ch });
}

// =====================================================================
// CONTRAT ANNUEL TYPE
// =====================================================================
async function contrat() {
  const ch = [];
  const art = (n, titre) => H2(`Article ${n} — ${titre}`);

  ch.push(...cover({
    titre: 'Contrat de mission d\'intervenant en prévention des risques professionnels',
    sousTitre: 'Contrat annuel — prestation « Préventeur à temps partagé »',
    statut: {
      titre: 'Trame non validée juridiquement',
      ton: 'alerte',
      texte: [
        'Cette trame est un document de travail. Elle doit être relue et validée par un juriste ou un avocat avant toute signature.',
        'Les clauses relatives à la protection des données personnelles et à la responsabilité appellent une attention particulière : elles engagent la structure au-delà de la durée du contrat.',
        'Le contrat ne peut être proposé qu\'après obtention du récépissé d\'enregistrement de l\'intervenant.',
      ],
    },
    meta: [
      ['Prestataire', `${E.raison}, ${E.adresse}`],
      ['Représenté par', `${E.gerant}, gérant`],
      ['Qualité', 'Intervenant en prévention des risques professionnels enregistré — ' + f('numéro et date du récépissé').t],
      ['Client', f('raison sociale, forme, capital, siège, SIRET').t],
      ['Représenté par', f('nom, prénom, qualité').t],
      ['Version', `Version 1 du ${DATE_DOC}`],
    ],
  }));

  ch.push(pageBreak(), H1('Préambule'));
  ch.push(P('Le client exerce une activité de ' + f('activité').t + ' et emploie ' + f('effectif').t + ' salariés. Au titre de ses obligations en matière de santé et de sécurité, il doit évaluer les risques professionnels, transcrire les résultats de cette évaluation, tenir cette transcription à jour et mettre en œuvre les actions de prévention qui en découlent.'));
  ch.push(P('Le client a désigné un ou plusieurs salariés compétents pour s\'occuper des activités de protection et de prévention des risques professionnels. Constatant que la compétence disponible en interne ne suffit pas à couvrir l\'ensemble de ces activités, il a décidé de faire appel à un intervenant en prévention des risques professionnels extérieur, après avoir recueilli l\'avis de son comité social et économique.'));
  ch.push(P('Le prestataire est enregistré en cette qualité auprès de la direction régionale de l\'économie, de l\'emploi, du travail et des solidarités du Grand Est, sous le numéro ' + f('numéro de récépissé').t + '.'));
  ch.push(spacer(), MENTION_VERIF());

  ch.push(H1('Clauses', { pageBreakBefore: true }));

  ch.push(art(1, 'Objet'));
  ch.push(P('Le prestataire assure auprès du client une mission récurrente d\'appui à la prévention des risques professionnels, dans le périmètre défini à l\'annexe 1, à raison d\'une journée par mois sur site.'));
  ch.push(P('La mission a pour finalité de maintenir à jour l\'évaluation des risques et le plan d\'action, d\'accompagner le ou les salariés compétents désignés, et de préparer le client à répondre aux demandes des autorités de contrôle.'));

  ch.push(art(2, 'Conditions préalables à l\'entrée en vigueur'));
  ch.push(P('Le contrat ne prend effet qu\'après réalisation des trois conditions suivantes.'));
  ch.push(LI('Désignation écrite par le client d\'un ou plusieurs salariés compétents, et communication de cette désignation au prestataire.'));
  ch.push(LI('Recueil par le client de l\'avis de son comité social et économique sur le recours à un intervenant extérieur. Le client remet au prestataire une copie de l\'extrait de procès-verbal correspondant.'));
  ch.push(LI('Réalisation de l\'audit d\'entrée prévu à l\'annexe 2, dont les conclusions sont annexées au présent contrat.'));
  ch.push(spacer(), box('L\'avis du comité social et économique est un préalable légal. Le prestataire ne commence pas l\'exécution avant que cet avis lui ait été remis, y compris si le client le lui demande.', { titre: 'Clause non négociable', ton: 'alerte' }));

  ch.push(art(3, 'Périmètre des prestations'));
  ch.push(P('Le périmètre détaillé figure à l\'annexe 1. Il comprend notamment la mise à jour du document unique d\'évaluation des risques professionnels et du plan d\'action, l\'analyse des accidents et des presqu\'accidents, l\'animation des causeries de sécurité, le suivi du calendrier réglementaire, la préparation des contrôles, et l\'interface avec le comité social et économique sur les sujets de santé et de sécurité.'));

  ch.push(art(4, 'Exclusions'));
  ch.push(P('Sont expressément exclus du périmètre :'));
  ch.push(LI('la substitution au client dans l\'exécution de ses obligations légales ;'));
  ch.push(LI('les missions relevant du service de prévention et de santé au travail auquel le client adhère, notamment le suivi médical individuel des salariés ;'));
  ch.push(LI('la réalisation des vérifications périodiques réglementaires relevant d\'organismes agréés, dont le prestataire assure le seul suivi ;'));
  ch.push(LI('les mesures d\'exposition et prélèvements nécessitant un laboratoire accrédité ;'));
  ch.push(LI('les actions de formation, qui font l\'objet de conventions distinctes ;'));
  ch.push(LI('la représentation du client devant une juridiction ou une autorité de contrôle.'));

  ch.push(art(5, 'Modalités d\'exécution'));
  ch.push(P('Les interventions ont lieu sur le site du client, à raison d\'une journée par mois. Un calendrier annuel est arrêté à la signature et annexé au contrat. Toute modification d\'une date convenue est notifiée au moins ' + f('nombre').t + ' jours ouvrés à l\'avance.'));
  ch.push(P('Le client met à disposition du prestataire un accès aux locaux et aux postes de travail concernés, les documents nécessaires à la mission, et un interlocuteur désigné disponible aux points d\'ouverture et de clôture de chaque journée.'));
  ch.push(P('Une journée non utilisée du fait du client, non reportée dans les conditions ci-dessus, est due.'));

  ch.push(art(6, 'Obligations du client'));
  ch.push(LI('Communiquer au prestataire toute information utile à l\'appréciation des risques, y compris les événements survenus entre deux visites.'));
  ch.push(LI('Informer le prestataire de tout projet d\'aménagement important ou de toute information nouvelle relative à un risque.'));
  ch.push(LI('Décider des actions de prévention et en assurer la mise en œuvre. Le prestataire propose, le client décide.'));
  ch.push(LI('Assurer la sécurité du prestataire pendant sa présence sur site et lui communiquer les consignes applicables.'));

  ch.push(art(7, 'Livrables et propriété'));
  ch.push(P('À chaque visite, le prestataire remet un relevé mentionnant les constats, les actions décidées, les responsables désignés et les échéances. Le document unique et le plan d\'action mis à jour sont remis dans un format exploitable par le client, accompagnés de leurs versions antérieures.'));
  ch.push(P('Les livrables produits pour le compte du client lui appartiennent dès leur paiement. Le prestataire conserve la propriété de ses trames, grilles et méthodes, dont le client reçoit un droit d\'usage interne non exclusif et non cessible.'));
  ch.push(P('Le client demeure responsable de la conservation de chaque version successive de son document unique, pour la durée prévue par les textes applicables.'));

  ch.push(art(8, 'Liberté de choix du prestataire et prévention des conflits d\'intérêts'));
  ch.push(P('Le prestataire exerce par ailleurs une activité de formation professionnelle. Les parties conviennent des règles suivantes.'));
  DEONTO.forEach((r) => ch.push(LI(r)));
  ch.push(P('Toute préconisation de formation figurant dans un livrable est accompagnée de la mention expresse que le client reste libre du choix du prestataire chargé de la mettre en œuvre. Le présent contrat ne comporte aucune exclusivité ni obligation d\'achat de formation.'));

  ch.push(art(9, 'Confidentialité'));
  ch.push(P('Le prestataire s\'engage à ne divulguer à aucun tiers les informations dont il a connaissance à l\'occasion de la mission, pendant toute sa durée et pendant ' + f('durée, par exemple cinq ans').t + ' après son terme. Cet engagement ne s\'oppose pas à la communication d\'informations à une autorité de contrôle qui les requiert légalement.'));

  ch.push(art(10, 'Données à caractère personnel'));
  ch.push(P('Dans le cadre de la mission, le prestataire traite des données à caractère personnel pour le compte du client. Le client détermine les finalités et les moyens du traitement ; le prestataire agit sur ses instructions documentées.'));
  ch.push(P('Le prestataire s\'engage à ne traiter les données que pour l\'exécution de la mission, à en garantir la confidentialité, à mettre en œuvre des mesures de sécurité appropriées, à ne recourir à aucun sous-traitant ultérieur sans autorisation écrite préalable, à assister le client en cas de demande d\'exercice de droits ou de violation de données, et à restituer ou détruire les données au terme du contrat selon l\'instruction du client.'));
  ch.push(spacer(), box([
    'Cet article est réduit à l\'essentiel et doit être complété avant signature.',
    'Deux points appellent une analyse juridique : la qualification exacte des rôles entre le client et le prestataire, et le traitement des données relatives à la santé, qui peuvent apparaître dans l\'analyse des accidents et bénéficient d\'une protection renforcée.',
    'Une annexe dédiée décrivant les catégories de données, les finalités, les durées de conservation et les mesures de sécurité est à prévoir.',
  ], { titre: 'À faire valider par un juriste', ton: 'alerte' }));

  ch.push(art(11, 'Assurance'));
  ch.push(P('Le prestataire déclare être titulaire d\'une assurance de responsabilité civile professionnelle couvrant les conséquences pécuniaires de sa responsabilité au titre de la présente mission, souscrite auprès de ' + f('assureur et numéro de police').t + '. Une attestation en cours de validité est annexée au contrat et renouvelée à chaque échéance.'));

  ch.push(art(12, 'Responsabilité'));
  ch.push(P('Le prestataire est tenu d\'une obligation de moyens. Il conduit sa mission conformément aux règles de l\'art et aux textes applicables.'));
  ch.push(P('La conclusion du présent contrat ne décharge pas le client de ses obligations en matière de santé et de sécurité des travailleurs, dont il demeure seul débiteur. Le prestataire propose des mesures ; la décision de les mettre en œuvre et leur exécution appartiennent au client.'));
  ch.push(P('La responsabilité du prestataire ne peut être engagée en cas d\'information inexacte ou incomplète communiquée par le client, ni en cas de non-exécution par le client des actions préconisées. Sauf faute lourde ou dol, elle est plafonnée à ' + f('plafond, par exemple le montant annuel du contrat').t + '.'));

  ch.push(art(13, 'Prix et paiement'));
  ch.push(P('Le prix de la prestation est fixé à ' + f('montant').t + ' euros hors taxes par mois, soit ' + f('montant').t + ' euros hors taxes par an, pour la formule ' + f('formule souscrite').t + '.'));
  ch.push(P('La facturation est mensuelle, à terme échu. Le paiement intervient à ' + f('délai').t + ' jours à compter de la date de facture. Les frais de déplacement sont ' + f('inclus, ou facturés selon barème annexé').t + '.'));
  ch.push(spacer(), box('Le régime de taxe sur la valeur ajoutée applicable au conseil en prévention doit être confirmé par le cabinet comptable avant l\'émission de la première facture. Ne pas reprendre par défaut le régime appliqué aux actions de formation.', { titre: 'Mention fiscale à compléter', ton: 'alerte' }));

  ch.push(art(14, 'Révision du prix'));
  ch.push(P('Le prix est ferme pour la durée initiale. En cas de reconduction, il peut être révisé une fois par an, dans la limite de ' + f('indice ou pourcentage').t + ', après information écrite du client au moins ' + f('délai').t + ' avant l\'échéance.'));
  ch.push(P('Une variation d\'effectif faisant sortir le client de la tranche correspondant à sa formule ouvre droit à un réexamen de la formule souscrite.'));

  ch.push(art(15, 'Durée et reconduction'));
  ch.push(P('Le contrat est conclu pour une durée de douze mois à compter du ' + f('date').t + '. Il se renouvelle ensuite par périodes de douze mois, sauf dénonciation par l\'une des parties adressée à l\'autre au moins ' + f('délai, par exemple trois mois').t + ' avant l\'échéance, par tout moyen conférant date certaine.'));

  ch.push(art(16, 'Résiliation'));
  ch.push(P('En cas de manquement grave de l\'une des parties à ses obligations, l\'autre peut résilier le contrat après mise en demeure restée sans effet pendant ' + f('délai').t + ' jours.'));
  ch.push(P('Le prestataire peut résilier de plein droit en cas de retrait ou de non-renouvellement de son enregistrement, ou si le client lui demande d\'agir en contradiction avec ses obligations déontologiques. La résiliation ne donne lieu à aucune indemnité de part ni d\'autre ; les prestations exécutées restent dues.'));

  ch.push(art(17, 'Force majeure'));
  ch.push(P('Aucune partie ne peut être tenue responsable d\'un manquement résultant d\'un cas de force majeure. Si l\'empêchement dure plus de ' + f('durée').t + ', chaque partie peut résilier le contrat sans indemnité.'));

  ch.push(art(18, 'Droit applicable et différends'));
  ch.push(P('Le contrat est soumis au droit français. Les parties s\'efforcent de régler à l\'amiable tout différend relatif à son interprétation ou à son exécution. À défaut d\'accord dans un délai de ' + f('délai').t + ', le litige est porté devant le tribunal compétent de ' + f('ville').t + '.'));

  ch.push(H1('Annexes'));
  ch.push(tbl([
    ['Annexe', 'Contenu'],
    ['Annexe 1', 'Périmètre détaillé des prestations et formule souscrite'],
    ['Annexe 2', 'Rapport d\'audit d\'entrée et feuille de route annuelle'],
    ['Annexe 3', 'Calendrier annuel des interventions'],
    ['Annexe 4', 'Extrait du procès-verbal portant avis du comité social et économique'],
    ['Annexe 5', 'Désignation du ou des salariés compétents'],
    ['Annexe 6', 'Copie du récépissé d\'enregistrement de l\'intervenant'],
    ['Annexe 7', 'Attestation de responsabilité civile professionnelle'],
    ['Annexe 8', 'Annexe relative au traitement des données à caractère personnel'],
  ], { widths: [18, 82] }));

  ch.push(spacer(2));
  ch.push(tbl([
    [{ t: 'Pour le client', bold: true, fill: C.bleuClair, color: C.navy, align: AlignmentType.CENTER },
     { t: 'Pour le prestataire', bold: true, fill: C.bleuClair, color: C.navy, align: AlignmentType.CENTER }],
    [{ t: 'Nom, qualité, date, signature\n\n\n\n' }, { t: `${E.gerant}, gérant\nDate et signature\n\n\n` }],
  ], { widths: [50, 50], header: false, zebra: false }));

  return writeDoc({ file: `${OUT}/07-Contrat-annuel-type.docx`, sujet: 'Contrat annuel type', children: ch });
}

(async () => { await offre(); await contrat(); })().catch((e) => { console.error('ECHEC', e); process.exit(1); });
