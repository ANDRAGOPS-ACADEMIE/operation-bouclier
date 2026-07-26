/**
 * data.js — données permanentes et mentions normalisées.
 * Source : CLAUDE.md §1 (identité) et §11 (règles de production).
 * Aucune donnée réglementaire chiffrée non vérifiée ne doit figurer ici.
 */
const { C, N, B, box, P } = require('/home/user/operation-bouclier/preventeur-temps-partage/scripts/helpers');
const { TextRun } = require('docx');

// ------------------------------------------------------------------ entreprise
const E = {
  raison: 'ANDRAGOPS ACADÉMIE',
  gerant: 'Damien LEMORT',
  associes: [
    ['Damien LEMORT', 'Gérant, formateur SST et INRS, référent pédagogique'],
    ['Christian SCHROTZ', 'Référent qualité Qualiopi'],
    ['Arnaud BISCH', 'Référent handicap, formateur'],
  ],
  siret: '479 179 327 00040',
  nda: '42 67 04226 67',
  naf: '9499Z',
  qualiopi: 'CERT_S0526_0676',
  qualiopiAudit: 'Audit initial du 27 mai 2026, résultat favorable',
  inrs: 'H39116/2026/SST-1/O/15',
  inrsFin: '21 mai 2031',
  cnaps: 'CAR-067-2031-02-19-20261018123',
  adresse: '11 route de la Fédération, Bâtiment B, 67100 Strasbourg',
  tel: '07 59 73 82 72',
  mail: 'info@andragops-academie.fr',
  web: 'andragops-academie.fr',
  couveuse: 'Couveuse CRÉACITÉ (Strasbourg), convention d\'appui au projet d\'entreprise',
  specialites: 'SST, MAC SST, PRAP IBC, incendie et évacuation, gestes et postures, sûreté et SEOD, gestion de crise',
};

const DATE_DOC = '26 juillet 2026';
const DATE_RECH = '16 juillet 2026';

// --------------------------------------------------------- champs à compléter
/** Marqueur de champ à compléter, dans un paragraphe. */
const F = (label) => new TextRun({
  text: `[ à compléter : ${label} ]`, bold: true, font: 'Calibri', size: 22, color: C.rouge,
});
/** Marqueur de champ à compléter, dans une cellule de tableau. */
const f = (label = '') => ({
  t: label ? `[ ${label} ]` : '[ à compléter ]', color: C.rouge, bold: true,
});

// ------------------------------------------------------------------ mentions
/** Mention de vérification réglementaire — obligatoire sur tout livrable citant un texte. */
const MENTION_VERIF = () => box([
  `Les références juridiques de ce document reprennent la recherche documentaire interne conduite le ${DATE_RECH} sur sources officielles.`,
  `Elles n'ont pas pu être revérifiées en ligne le ${DATE_DOC} : l'accès aux sites Légifrance, DREETS, ameli.fr, BOFiP et Carsat était indisponible depuis le poste de production.`,
  'Avant tout dépôt administratif et avant toute remise à un client, chaque article cité doit être rouvert sur Légifrance dans sa version en vigueur, et chaque dispositif de financement sur le site de l\'Assurance Maladie – Risques professionnels.',
], { titre: 'Statut des références réglementaires', ton: 'alerte' });

/** Mention de statut projet — obligatoire sur les livrables commerciaux (CLAUDE.md §8). */
const MENTION_PROJET = () => box([
  'Document de travail interne. Il ne doit pas être diffusé à un prospect ni à un client en l\'état.',
  'L\'offre décrite suppose l\'enregistrement effectif de Damien LEMORT en qualité d\'intervenant en prévention des risques professionnels auprès de la DREETS Grand Est. Tant que le récépissé d\'enregistrement n\'est pas obtenu, aucune prestation ne peut être présentée sous ce titre.',
  'Les montants et les mentions signalés en rouge restent à confirmer.',
], { titre: 'Statut du document — projet sous condition', ton: 'alerte' });

/** Distinction obligation légale / recommandation (CLAUDE.md §11). */
const LEGENDE_OR = () => box([
  'OBLIGATION : ce que le texte impose à l\'employeur.',
  'RECOMMANDATION ANDRAGOPS : ce que nous conseillons au-delà du texte, sans que la loi l\'exige.',
], { titre: 'Convention de lecture', ton: 'info' });

/** Règle déontologique interne (CLAUDE.md §5), reprise à l'identique partout. */
const DEONTO = [
  'Séparer clairement, dans les rapports remis, la mission de conseil de la prestation de formation.',
  'Mentionner explicitement que le client reste libre du choix du prestataire pour les actions préconisées.',
  'Ne jamais détenir de participation au capital d\'une entreprise cliente.',
  'Actualiser la déclaration d\'intérêts à chaque changement substantiel.',
];

/** Positionnement imposé par L.4644-1 (CLAUDE.md §6). */
const POSITIONNEMENT =
  'Nous accompagnons votre salarié compétent désigné : nous le formons, nous l\'outillons, nous auditons son dispositif. ' +
  'Nous intervenons comme intervenant en prévention des risques professionnels externe là où la compétence interne n\'existe pas.';

module.exports = { E, DATE_DOC, DATE_RECH, F, f, MENTION_VERIF, MENTION_PROJET, LEGENDE_OR, DEONTO, POSITIONNEMENT };
