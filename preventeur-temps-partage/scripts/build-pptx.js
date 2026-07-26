/**
 * build-pptx.js — Argumentaire dirigeant (CLAUDE.md §9 livrable 6).
 * pptxgenjs, LAYOUT_WIDE, couleurs hex sans dièse (§11).
 */
const PptxGenJS = require('pptxgenjs');

const OUT = '/home/user/operation-bouclier/preventeur-temps-partage';
const NAVY = '0F2D4B', BLEU = '1F4E79', OR = 'C9A66B', CREME = 'FAF7F2',
      BLANC = 'FFFFFF', BLEUC = 'D9E2F3', ROUGE = 'C00000', VERT = '2E6B3E', GRIS = '595959';
const FF = 'Calibri';
const SUJET = 'Argumentaire dirigeant';

const pres = new PptxGenJS();
pres.layout = 'LAYOUT_WIDE';        // 13,333 x 7,5 pouces
pres.author = 'ANDRAGOPS Académie';
pres.title = 'Le préventeur à temps partagé';

pres.defineSlideMaster({
  title: 'ANDRAGOPS',
  background: { color: BLANC },
  objects: [
    { rect: { x: 0, y: 7.02, w: 13.333, h: 0.018, fill: { color: OR } } },
    { text: {
      text: `ANDRAGOPS Académie · ${SUJET}`,
      options: { x: 0.5, y: 7.06, w: 8, h: 0.3, fontFace: FF, fontSize: 9, color: NAVY, valign: 'middle' },
    } },
  ],
  slideNumber: { x: 12.4, y: 7.06, w: 0.5, h: 0.3, fontFace: FF, fontSize: 9, color: GRIS, align: 'right' },
});

/** Diapositive de contenu : bandeau de titre navy + filet or. */
function slide(titre, sousTitre) {
  const s = pres.addSlide({ masterName: 'ANDRAGOPS' });
  s.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.95, fill: { color: NAVY } });
  s.addShape(pres.ShapeType.rect, { x: 0, y: 0.95, w: 13.333, h: 0.035, fill: { color: OR } });
  s.addText(titre, { x: 0.5, y: 0.1, w: 12.4, h: 0.5, fontFace: FF, fontSize: 24, bold: true, color: BLANC, valign: 'middle' });
  if (sousTitre) {
    s.addText(sousTitre, { x: 0.5, y: 0.58, w: 12.4, h: 0.3, fontFace: FF, fontSize: 12, color: BLEUC, valign: 'middle' });
  }
  return s;
}

/** Puces homogènes. */
const puces = (s, items, o = {}) => s.addText(
  items.map((t) => ({ text: t, options: { bullet: { code: '25A0' }, breakLine: true } })),
  { x: o.x ?? 0.7, y: o.y ?? 1.35, w: o.w ?? 12, h: o.h ?? 5.3,
    fontFace: FF, fontSize: o.fontSize ?? 15, color: o.color ?? '000000', lineSpacingMultiple: o.ls ?? 1.4, valign: 'top' });

/** Encadré coloré avec titre. */
function encadre(s, x, y, w, h, titre, texte, accent = BLEU, fill = CREME) {
  s.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: fill }, line: { color: fill, width: 0 } });
  s.addShape(pres.ShapeType.rect, { x, y, w: 0.06, h, fill: { color: accent } });
  // L'or manque de contraste sur fond crème : on garde le filet or, le titre passe en navy.
  const cTitre = accent === OR ? NAVY : accent;
  s.addText(titre, { x: x + 0.22, y: y + 0.1, w: w - 0.4, h: 0.32, fontFace: FF, fontSize: 13, bold: true, color: cTitre });
  s.addText(texte, { x: x + 0.22, y: y + 0.45, w: w - 0.4, h: h - 0.58, fontFace: FF, fontSize: 12.5, color: '000000',
    valign: 'top', lineSpacingMultiple: 1.25 });
}

/** Tableau charté. */
function table(s, head, rows, opts = {}) {
  const th = head.map((t) => ({ text: t, options: { fill: { color: NAVY }, color: BLANC, bold: true, align: 'center', valign: 'middle' } }));
  const body = rows.map((r, i) => r.map((c) => {
    const o = (typeof c === 'object' && c !== null) ? c : { text: String(c) };
    return { text: o.text, options: {
      fill: { color: o.fill || (i % 2 ? BLANC : CREME) },
      color: o.color || '000000', bold: !!o.bold,
      align: o.align || 'left', valign: 'middle' } };
  }));
  s.addTable([th, ...body], {
    x: opts.x ?? 0.6, y: opts.y ?? 1.35, w: opts.w ?? 12.13,
    colW: opts.colW, rowH: opts.rowH ?? 0.36,
    fontFace: FF, fontSize: opts.fontSize ?? 12,
    border: { type: 'solid', color: BLEUC, pt: 0.5 },
    autoPage: false,
  });
}

// =====================================================================
// 1 — Couverture
// =====================================================================
{
  const s = pres.addSlide({ masterName: 'ANDRAGOPS' });
  s.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 7.5, fill: { color: NAVY } });
  s.addText('ANDRAGOPS ACADÉMIE', { x: 1, y: 1.5, w: 11, h: 0.4, fontFace: FF, fontSize: 15, bold: true, color: OR, charSpacing: 3 });
  s.addShape(pres.ShapeType.rect, { x: 1, y: 2.05, w: 4.2, h: 0.04, fill: { color: OR } });
  s.addText('Le préventeur à temps partagé', { x: 1, y: 2.4, w: 11.3, h: 1.1, fontFace: FF, fontSize: 42, bold: true, color: BLANC });
  s.addText('Une fonction de prévention dans votre entreprise, un jour par mois',
    { x: 1, y: 3.6, w: 11.3, h: 0.5, fontFace: FF, fontSize: 19, color: BLEUC });
  s.addText('11 route de la Fédération, Bâtiment B, 67100 Strasbourg  ·  07 59 73 82 72  ·  info@andragops-academie.fr',
    { x: 1, y: 5.9, w: 11.3, h: 0.35, fontFace: FF, fontSize: 11, color: BLEUC });
  s.addText('Organisme certifié Qualiopi au titre des actions de formation  ·  Habilitation INRS pour le dispositif de sauvetage secourisme du travail',
    { x: 1, y: 6.25, w: 11.3, h: 0.35, fontFace: FF, fontSize: 10, color: GRIS });
}

// =====================================================================
// 2 — Statut du document
// =====================================================================
{
  const s = slide('Statut de ce document', 'Page interne — à retirer avant toute présentation à un client');
  encadre(s, 0.6, 1.4, 12.13, 1.9, 'Diffusion interdite en l\'état',
    'Ce diaporama est une maquette de travail. Il ne peut être présenté à un dirigeant qu\'après obtention du récépissé ' +
    'd\'enregistrement de Damien LEMORT comme intervenant en prévention des risques professionnels auprès de la DREETS Grand Est.\n' +
    'Deux pages sont volontairement incomplètes : celle des sanctions et celle des financements. Les montants qui y figureraient ' +
    'n\'ont pas pu être vérifiés sur source officielle.', ROUGE);
  encadre(s, 0.6, 3.5, 5.95, 2.9, 'Ce qui est vérifié',
    'Les obligations décrites reposent sur la recherche documentaire interne du 16 juillet 2026, menée sur sources officielles.\n\n' +
    'Le positionnement au regard de l\'article L.4644-1 du Code du travail.\n\n' +
    'Les prix, le contenu de la prestation et les engagements de service, qui relèvent de nos choix.', VERT);
  encadre(s, 6.78, 3.5, 5.95, 2.9, 'Ce qui reste à confirmer',
    'Les montants des sanctions en cas de document unique absent ou non mis à jour.\n\n' +
    'Les montants, taux et conditions des subventions de prévention, et l\'éligibilité d\'une mission d\'intervenant à ces financements.\n\n' +
    'Le régime de taxe sur la valeur ajoutée applicable au conseil en prévention.', ROUGE);
}

// =====================================================================
// 3 — Le constat
// =====================================================================
{
  const s = slide('Votre situation, telle que nous la rencontrons');
  puces(s, [
    'Vous portez les mêmes obligations de prévention qu\'un groupe de dix mille salariés.',
    'Vous n\'avez ni préventeur, ni service santé et sécurité, ni budget pour un poste à temps plein.',
    'La fonction est confiée à un responsable de production, au responsable qualité ou à l\'assistante de direction, en plus de leur travail.',
    'Votre document unique date de plusieurs années. Personne ne sait précisément où il se trouve.',
    'Le plan d\'action existe sur le papier. Aucune action n\'a de responsable ni d\'échéance tenue.',
    'Vous découvrirez l\'étendue du sujet le jour d\'un accident ou d\'un contrôle.',
  ], { y: 1.5, h: 3.5 });
  encadre(s, 0.6, 5.15, 12.13, 1.35, 'Le vrai problème n\'est pas la compétence, c\'est la régularité',
    'Un consultant qui passe une fois produit un document. Il redevient obsolète en dix-huit mois parce que personne ne le fait vivre. ' +
    'La prévention n\'est pas un livrable, c\'est une fonction qui doit être tenue toute l\'année.', OR);
}

// =====================================================================
// 4 — Ce que la loi impose
// =====================================================================
{
  const s = slide('Ce que la loi impose', 'Obligations de l\'employeur — références à revérifier avant diffusion');
  table(s, ['Obligation', 'À partir de quel effectif', 'Ce que cela implique concrètement'], [
    ['Évaluer les risques et transcrire les résultats', { text: 'Dès le premier salarié', align: 'center' },
      'Un document unique existant, retrouvable, et qui décrit votre activité réelle.'],
    ['Mettre à jour cette évaluation chaque année', { text: 'À partir de 11 salariés', align: 'center' },
      'Une révision annuelle datée, et non une reprise du même fichier.'],
    ['Mettre à jour lors d\'un aménagement important ou d\'une information nouvelle sur un risque',
      { text: 'Toutes tailles', align: 'center' }, 'Un nouvel atelier, une nouvelle machine, un nouveau produit déclenchent une mise à jour.'],
    ['Établir un plan d\'action de prévention', { text: 'Forme variable selon l\'effectif', align: 'center' },
      'Des actions datées, avec un responsable désigné, révisées à chaque mise à jour.'],
    ['Conserver chaque version successive', { text: 'Toutes tailles', align: 'center' },
      'Sur une durée longue. L\'absence d\'historique est démontrable immédiatement.'],
    ['Consulter le comité social et économique', { text: 'Selon les seuils applicables', align: 'center' },
      'Sur le document unique et sur ses mises à jour.'],
    ['Désigner un ou plusieurs salariés compétents', { text: 'Toutes tailles', align: 'center' },
      'Une désignation écrite, et une personne qui a réellement les moyens d\'exercer.'],
  ], { rowH: 0.62, fontSize: 11.5, colW: [4.4, 2.6, 5.13] });
  s.addText('Le dépôt du document unique sur un portail numérique national a été prévu par la loi. Son entrée en vigueur effective doit être vérifiée : ' +
    'en pratique, la traçabilité reste aujourd\'hui à votre charge.',
    { x: 0.6, y: 6.35, w: 12.13, h: 0.5, fontFace: FF, fontSize: 10.5, color: GRIS, italic: true });
}

// =====================================================================
// 5 — Sanctions (page volontairement incomplète)
// =====================================================================
{
  const s = slide('Ce que vous risquez', 'Page incomplète — ne pas présenter avant vérification');
  encadre(s, 0.6, 1.4, 12.13, 1.5, 'Pourquoi cette page est vide',
    'Les montants de sanction qui circulent proviennent de sources commerciales, non officielles. Nous refusons de les reprendre. ' +
    'Ils doivent être relevés sur Légifrance, articles du Code du travail relatifs aux infractions de l\'employeur et articles ' +
    'correspondants du Code pénal, puis validés par un juriste avant d\'être écrits sur une diapositive.', ROUGE);
  s.addText('Nature des conséquences possibles, à documenter avant diffusion',
    { x: 0.6, y: 3.1, w: 12.13, h: 0.35, fontFace: FF, fontSize: 15, bold: true, color: NAVY });
  table(s, ['Type de conséquence', 'À vérifier avant de l\'écrire'], [
    ['Sanction pénale pour absence ou défaut de mise à jour du document unique',
      { text: 'Article applicable, classe de contravention, montant, régime de récidive, multiplicateur pour la personne morale', color: ROUGE }],
    ['Suites d\'un contrôle de l\'inspection du travail',
      { text: 'Nature des suites possibles : observations, mise en demeure, procès-verbal', color: ROUGE }],
    ['Conséquences en cas d\'accident du travail',
      { text: 'Régime de responsabilité applicable et incidence de l\'absence d\'évaluation des risques', color: ROUGE }],
    ['Incidence sur les cotisations accidents du travail',
      { text: 'Mécanismes de majoration éventuels auprès de la Carsat', color: ROUGE }],
  ], { y: 3.5, rowH: 0.58, fontSize: 11, colW: [5.2, 6.93] });
  s.addText('En attendant, l\'argumentaire tient sans chiffre de sanction : un document unique absent ou périmé se constate en cinq minutes, ' +
    'et c\'est la première pièce demandée lors d\'un contrôle.',
    { x: 0.6, y: 6.5, w: 12.13, h: 0.45, fontFace: FF, fontSize: 11, color: NAVY, italic: true });
}

// =====================================================================
// 6 — Notre réponse
// =====================================================================
{
  const s = slide('Notre réponse', 'Une fonction tenue dans la durée, pas une prestation ponctuelle');
  const cartes = [
    ['Une journée par mois', 'Sur votre site, à date planifiée à l\'avance sur l\'année.'],
    ['Un contrat annuel', 'Douze journées, reconductible. La prévention se construit sur un cycle long.'],
    ['Le même intervenant', 'Il connaît vos ateliers, vos machines et vos équipes au bout de trois visites.'],
    ['Un relevé à chaque visite', 'Constats, actions décidées, responsables, échéances. Rien ne se perd.'],
  ];
  cartes.forEach(([t, d], i) => {
    const x = 0.6 + (i % 2) * 6.18, y = 1.45 + Math.floor(i / 2) * 1.55;
    encadre(s, x, y, 5.95, 1.35, t, d, BLEU);
  });
  encadre(s, 0.6, 4.65, 12.13, 1.8, 'Ce que la régularité change',
    'Le plan d\'action avance entre deux visites parce que quelqu\'un vient en vérifier l\'avancement.\n' +
    'Les accidents et les presqu\'accidents sont analysés quand ils se produisent, pas six mois après.\n' +
    'Les échéances de recyclage et de vérification sont anticipées au lieu d\'être découvertes en retard.\n' +
    'Votre encadrement de proximité finit par s\'approprier le sujet, parce qu\'il en parle tous les mois.', VERT);
}

// =====================================================================
// 7 — Notre place dans la loi
// =====================================================================
{
  const s = slide('Notre place exacte au regard de la loi', 'Article L.4644-1 du Code du travail');
  s.addText('La loi impose une hiérarchie que nous respectons : la compétence interne d\'abord.',
    { x: 0.6, y: 1.35, w: 12.13, h: 0.4, fontFace: FF, fontSize: 15, color: '000000' });
  const etapes = [
    ['1', 'Vous désignez un ou plusieurs salariés compétents', 'Obligation qui vous incombe', NAVY],
    ['2', 'Vous recueillez l\'avis de votre comité social et économique', 'Préalable légal au recours externe', NAVY],
    ['3', 'Nous formons et nous outillons la personne désignée', 'Notre premier rôle', BLEU],
    ['4', 'Nous intervenons comme intervenant externe là où la compétence interne n\'existe pas', 'Notre second rôle', BLEU],
  ];
  etapes.forEach(([n, t, r, col], i) => {
    const y = 1.9 + i * 0.95;
    s.addShape(pres.ShapeType.rect, { x: 0.6, y, w: 0.62, h: 0.75, fill: { color: col } });
    s.addText(n, { x: 0.6, y, w: 0.62, h: 0.75, fontFace: FF, fontSize: 20, bold: true, color: BLANC, align: 'center', valign: 'middle' });
    s.addShape(pres.ShapeType.rect, { x: 1.22, y, w: 11.51, h: 0.75, fill: { color: i < 2 ? BLEUC : CREME } });
    s.addText(t, { x: 1.45, y: y + 0.06, w: 8.4, h: 0.35, fontFace: FF, fontSize: 14, bold: true, color: NAVY, valign: 'middle' });
    s.addText(r, { x: 1.45, y: y + 0.4, w: 8.4, h: 0.3, fontFace: FF, fontSize: 11.5, color: GRIS, valign: 'middle' });
  });
  encadre(s, 0.6, 5.72, 12.13, 1.2, 'Ce que nous ne faisons pas',
    'Nous ne remplaçons pas votre salarié compétent, et le recours à un intervenant extérieur ne transfère pas votre responsabilité ' +
    'en matière de santé et de sécurité. Nous proposons, vous décidez.', ROUGE);
}

// =====================================================================
// 8 — La journée type
// =====================================================================
{
  const s = slide('À quoi ressemble la journée mensuelle');
  table(s, ['Séquence', 'Durée', 'Contenu'], [
    ['Point d\'ouverture', { text: '30 min', align: 'center' },
      'Événements du mois, avancement des actions engagées, sujets à traiter dans la journée.'],
    ['Terrain', { text: '2 h', align: 'center' },
      'Observation des situations de travail, échanges avec les opérateurs et l\'encadrement, relevé des écarts.'],
    ['Travail documentaire', { text: '2 h', align: 'center' },
      'Mise à jour du document unique et du plan d\'action, analyse des événements, tenue des registres.'],
    ['Animation', { text: '45 min', align: 'center' },
      'Causerie ou quart d\'heure sécurité avec une équipe, sur un thème issu des constats du mois.'],
    ['Point de clôture', { text: '30 min', align: 'center' },
      'Restitution, actions décidées, responsables, échéances. Remise du relevé de visite.'],
  ], { rowH: 0.6, fontSize: 12.5, colW: [3.1, 1.4, 7.63] });
  encadre(s, 0.6, 5.0, 12.13, 1.5, 'Ce que nous attendons de vous',
    'Un interlocuteur désigné, disponible aux points d\'ouverture et de clôture. L\'accès aux postes de travail concernés. ' +
    'Et l\'information des événements survenus depuis la visite précédente : c\'est ce qui rend la journée utile.', BLEU);
}

// =====================================================================
// 9 — Le cycle annuel
// =====================================================================
{
  const s = slide('Le cycle sur douze mois', 'Chaque visite porte un thème dominant, en plus du traitement courant');
  const mois = [
    ['1', 'Audit d\'entrée et feuille de route'], ['2', 'Évaluation des risques, première tranche'],
    ['3', 'Évaluation des risques et plan d\'action'], ['4', 'Vérifications périodiques et registres'],
    ['5', 'Risque incendie et organisation des secours'], ['6', 'Exercice d\'évacuation'],
    ['7', 'Accueil sécurité et formation au poste'], ['8', 'Risques liés à l\'activité physique'],
    ['9', 'Analyse des accidents et arbre des causes'], ['10', 'Entreprises extérieures et coactivité'],
    ['11', 'Préparation à un contrôle'], ['12', 'Revue annuelle avec la direction'],
  ];
  mois.forEach(([n, t], i) => {
    const col = i % 4, lig = Math.floor(i / 4);
    const x = 0.6 + col * 3.09, y = 1.5 + lig * 1.75;
    s.addShape(pres.ShapeType.rect, { x, y, w: 2.9, h: 1.5, fill: { color: CREME }, line: { color: BLEUC, width: 0.5 } });
    s.addShape(pres.ShapeType.rect, { x, y, w: 2.9, h: 0.05, fill: { color: OR } });
    s.addText(`MOIS ${n}`, { x: x + 0.15, y: y + 0.14, w: 2.6, h: 0.3, fontFace: FF, fontSize: 11, bold: true, color: OR });
    s.addText(t, { x: x + 0.15, y: y + 0.45, w: 2.6, h: 0.9, fontFace: FF, fontSize: 12.5, color: NAVY, valign: 'top' });
  });
  s.addText('Le cycle est un cadre. Un accident, un projet d\'aménagement ou une visite de l\'inspection du travail réordonne les priorités du mois concerné.',
    { x: 0.6, y: 6.5, w: 12.13, h: 0.35, fontFace: FF, fontSize: 11, color: GRIS, italic: true });
}

// =====================================================================
// 10 — Les formules
// =====================================================================
{
  const s = slide('Les trois formules', 'Prix hors taxes — régime de taxe sur la valeur ajoutée à confirmer');
  const F = [['ESSENTIEL', 'De 20 à 49 salariés', '500 € HT', '6 000 € HT'],
             ['RENFORCÉ', 'De 50 à 99 salariés', '700 € HT', '8 400 € HT'],
             ['INTÉGRAL', 'De 100 à 150 salariés', '900 € HT', '10 800 € HT']];
  F.forEach(([nom, cible, m, a], i) => {
    const x = 0.6 + i * 4.18;
    s.addShape(pres.ShapeType.rect, { x, y: 1.45, w: 3.95, h: 3.3, fill: { color: CREME }, line: { color: BLEUC, width: 0.5 } });
    s.addShape(pres.ShapeType.rect, { x, y: 1.45, w: 3.95, h: 0.62, fill: { color: NAVY } });
    s.addText(nom, { x, y: 1.45, w: 3.95, h: 0.62, fontFace: FF, fontSize: 18, bold: true, color: BLANC, align: 'center', valign: 'middle' });
    s.addText(cible, { x: x + 0.2, y: 2.2, w: 3.55, h: 0.3, fontFace: FF, fontSize: 12.5, color: GRIS, align: 'center' });
    s.addText(m, { x: x + 0.2, y: 2.6, w: 3.55, h: 0.55, fontFace: FF, fontSize: 28, bold: true, color: NAVY, align: 'center' });
    s.addText('par mois', { x: x + 0.2, y: 3.15, w: 3.55, h: 0.25, fontFace: FF, fontSize: 11, color: GRIS, align: 'center' });
    s.addText(`soit ${a} par an`, { x: x + 0.2, y: 3.5, w: 3.55, h: 0.3, fontFace: FF, fontSize: 12, color: BLEU, align: 'center' });
    s.addText('12 journées sur site\nDocument unique et plan d\'action tenus à jour\nAnalyse des événements\nCauseries sécurité\nSuivi des échéances\nPréparation des contrôles',
      { x: x + 0.25, y: 3.85, w: 3.45, h: 0.85, fontFace: FF, fontSize: 10.5, color: '000000', valign: 'top', lineSpacingMultiple: 1.15 });
  });
  encadre(s, 0.6, 4.95, 12.13, 1.5, 'Ce que cela remplace',
    'Un préventeur salarié à temps plein représente un coût annuel sans commune mesure avec ces montants. ' +
    'L\'abonnement vous donne la fonction, pas le poste. Et il porte sur douze interventions réparties sur l\'année, ' +
    'pas sur un rapport remis une fois.', OR);
}

// =====================================================================
// 11 — Financements (page volontairement incomplète)
// =====================================================================
{
  const s = slide('Les financements mobilisables', 'Page incomplète — ne pas présenter avant vérification');
  encadre(s, 0.6, 1.4, 12.13, 1.65, 'Pourquoi cette page est vide',
    'L\'Assurance Maladie – Risques professionnels et la Carsat Alsace-Moselle proposent des aides financières aux petites ' +
    'et moyennes entreprises pour la prévention. Les intitulés des dispositifs, les taux, les plafonds et les conditions ' +
    'changent chaque année, et ceux de 2026 n\'ont pas pu être vérifiés.\n' +
    'Annoncer une aide qui serait ensuite refusée engagerait notre responsabilité envers vous. Nous préférons une page vide.', ROUGE);
  s.addText('Ce qui doit être vérifié auprès de la Carsat Alsace-Moselle avant d\'utiliser cette page',
    { x: 0.6, y: 3.25, w: 12.13, h: 0.35, fontFace: FF, fontSize: 15, bold: true, color: NAVY });
  puces(s, [
    'La liste exacte des subventions ouvertes en 2026 et leurs intitulés officiels.',
    'Les montants plancher et plafond, ainsi que le seuil d\'effectif d\'éligibilité.',
    'Le point décisif : une prestation intellectuelle de diagnostic réalisée par un intervenant extérieur est-elle une dépense éligible ?',
    'Les frais de personnel consacrés à la prévention sont-ils finançables, et selon quelles modalités ?',
    'Les règles de cumul et les conditions de forme des demandes.',
  ], { y: 3.65, h: 2.2, fontSize: 13.5 });
  encadre(s, 0.6, 5.95, 12.13, 0.95, 'À faire',
    'Contacter le service des aides financières de la Carsat Alsace-Moselle, télécharger le panorama en vigueur, ' +
    'et faire confirmer par écrit l\'éligibilité d\'une mission d\'intervenant en prévention des risques professionnels.', BLEU);
}

// =====================================================================
// 12 — Objections
// =====================================================================
{
  const s = slide('Les objections que nous entendons', 'Et ce que nous répondons');
  table(s, ['Ce que dit le dirigeant', 'Notre réponse'], [
    ['« On a déjà quelqu\'un qui s\'en occupe. »',
      'C\'est exactement ce que la loi demande, et c\'est notre point de départ. Nous ne le remplaçons pas : nous le formons, nous l\'outillons, et nous prenons ce qu\'il ne peut pas traiter seul. Combien de temps par mois y consacre-t-il réellement ?'],
    ['« On a déjà notre document unique. »',
      'De quand date sa dernière mise à jour ? Est-ce qu\'il décrit vos ateliers d\'aujourd\'hui ? Est-ce que vous avez conservé les versions antérieures ? Ce sont les trois questions que l\'on vous posera lors d\'un contrôle.'],
    ['« Notre service de santé au travail s\'en charge. »',
      'Il assure le suivi médical de vos salariés, et il peut vous appuyer. Il ne tient pas votre plan d\'action, il n\'analyse pas vos accidents et il n\'anime pas vos causeries sécurité chaque mois.'],
    ['« C\'est trop cher. »',
      'Comparez au coût d\'un préventeur salarié, et au coût d\'un seul accident avec arrêt. Nous étudions par ailleurs les financements mobilisables auprès de la Carsat.'],
    ['« Je préfère prendre un consultant ponctuellement. »',
      'C\'est ce que font la plupart des entreprises, et c\'est pour cela que leur document unique est périmé. Le problème n\'est pas de produire le document, c\'est de le faire vivre.'],
    ['« On n\'a jamais eu de problème. »',
      'C\'est vrai jusqu\'au premier. L\'obligation de mise à jour ne dépend pas de votre historique d\'accidents, et l\'absence de document se constate indépendamment de tout sinistre.'],
  ], { y: 1.28, rowH: 0.74, fontSize: 11, colW: [3.6, 8.53] });
}

// =====================================================================
// 13 — Déontologie
// =====================================================================
{
  const s = slide('Notre règle sur les conflits d\'intérêts', 'Parce que nous vendons aussi de la formation');
  s.addText('Une préconisation issue de notre mission de conseil peut porter sur une action de formation que nous commercialisons. ' +
    'La réglementation ne l\'interdit pas. Nous considérons que cela doit être encadré par écrit.',
    { x: 0.6, y: 1.35, w: 12.13, h: 0.7, fontFace: FF, fontSize: 14, color: '000000', lineSpacingMultiple: 1.25 });
  const regles = [
    ['Séparation', 'Dans nos rapports, la mission de conseil et la prestation de formation sont clairement distinguées.'],
    ['Liberté de choix', 'Chaque préconisation de formation porte la mention que vous restez libre du choix du prestataire.'],
    ['Aucune participation', 'Nous ne détenons jamais de parts au capital d\'une entreprise cliente.'],
    ['Transparence', 'Notre déclaration d\'intérêts est actualisée à chaque changement substantiel.'],
  ];
  regles.forEach(([t, d], i) => {
    const y = 2.15 + i * 1.08;
    encadre(s, 0.6, y, 12.13, 1.0, t, d, i === 1 ? OR : BLEU);
  });
  s.addText('Aucune clause d\'exclusivité, aucune obligation d\'achat de formation ne figure dans notre contrat.',
    { x: 0.6, y: 6.6, w: 12.13, h: 0.3, fontFace: FF, fontSize: 11.5, bold: true, color: NAVY });
}

// =====================================================================
// 14 — Prochaine étape
// =====================================================================
{
  const s = slide('Comment nous commençons');
  const etapes = [
    ['1', 'Un premier échange', 'Une heure, sans engagement. Nous regardons votre document unique, vos registres et votre organisation actuelle.'],
    ['2', 'L\'audit d\'entrée', 'Une journée sur site. Vous recevez un état des lieux chiffré, les écarts hiérarchisés et une feuille de route sur douze mois.'],
    ['3', 'L\'avis de votre comité social et économique', 'Préalable légal au recours à un intervenant extérieur. Nous fournissons une note explicative destinée à l\'instance.'],
    ['4', 'Le contrat annuel', 'Douze journées planifiées à l\'avance. La première visite se tient dans le mois qui suit la signature.'],
  ];
  etapes.forEach(([n, t, d], i) => {
    const y = 1.45 + i * 1.3;
    s.addShape(pres.ShapeType.rect, { x: 0.6, y, w: 0.85, h: 1.1, fill: { color: i === 2 ? OR : NAVY } });
    s.addText(n, { x: 0.6, y, w: 0.85, h: 1.1, fontFace: FF, fontSize: 26, bold: true, color: BLANC, align: 'center', valign: 'middle' });
    s.addShape(pres.ShapeType.rect, { x: 1.45, y, w: 11.28, h: 1.1, fill: { color: CREME }, line: { color: BLEUC, width: 0.5 } });
    s.addText(t, { x: 1.7, y: y + 0.12, w: 10.8, h: 0.35, fontFace: FF, fontSize: 15, bold: true, color: NAVY });
    s.addText(d, { x: 1.7, y: y + 0.48, w: 10.8, h: 0.55, fontFace: FF, fontSize: 12, color: '000000', valign: 'top' });
  });
  s.addText('ANDRAGOPS Académie  ·  07 59 73 82 72  ·  info@andragops-academie.fr  ·  andragops-academie.fr',
    { x: 0.6, y: 6.75, w: 12.13, h: 0.3, fontFace: FF, fontSize: 12, bold: true, color: NAVY, align: 'center' });
}

pres.writeFile({ fileName: `${OUT}/10-Argumentaire-dirigeant.pptx` })
  .then((f) => console.log('OK  ' + f.split('/').pop()))
  .catch((e) => { console.error('ECHEC', e); process.exit(1); });
