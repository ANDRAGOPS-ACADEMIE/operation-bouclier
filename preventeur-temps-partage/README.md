# Préventeur à temps partagé — livrables

Second chantier d'ANDRAGOPS Académie, mené en parallèle de « Territoire Prêt ».
Cadrage projet : `CLAUDE.md` à la racine du dépôt.

## Statut du projet

**Le projet reste suspendu au feu vert de la DREETS Grand Est** (cadrage §8). Tout ce qui est
commercial dans ce dossier est produit à l'état de projet et porte une mention de statut : rien
ne peut être diffusé avant obtention du récépissé d'enregistrement de Damien LEMORT comme
intervenant en prévention des risques professionnels.

## Livrables

| Fichier | Cadrage | Nature | Diffusable |
|---|---|---|---|
| `01-Dossier-enregistrement-IPRP.docx` | §9-1 | Demande d'enregistrement, voie de l'expérience, domaines et spécialités | Administratif — après complétion |
| `02-CV-prevention-Damien-LEMORT.docx` | §9-1 | Curriculum vitae orienté prévention des risques professionnels | Administratif — après complétion |
| `03-Declaration-interets-IPRP.docx` | §9-1 | Déclaration d'intérêts, trame reprenant l'arrêté du 2 octobre 2023 | Administratif — le modèle officiel prime |
| `04-Bordereau-pieces-justificatives.docx` | §9-1 | Bordereau, trame d'attestation de mission, récapitulatif quantifié | Administratif |
| `05-Trame-appel-DREETS-Grand-Est.docx` | §8 | Script d'appel, cinq questions, arbre de décision, courriel de confirmation | Interne |
| `06-Offre-Preventeur-temps-partage.docx` | §9-2 | Trois formules, journée mensuelle, cycle annuel, engagements de service | **Non** — projet |
| `07-Contrat-annuel-type.docx` | §9-3 | Contrat annuel : avis CSE, liberté de prestataire, données personnelles, responsabilité | **Non** — à valider par un juriste |
| `08-Grille-tarifaire.xlsx` | §9-4 | Paliers, rentabilité par formule, sensibilité, capacité, portefeuille | Interne |
| `09-Methode-audit-entree.docx` | §9-5 | Sept domaines, cotation de 0 à 3, indice de maturité, structure du rapport | Interne |
| `10-Argumentaire-dirigeant.pptx` | §9-6 | Quatorze diapositives, obligations, objections, déontologie | **Non** — projet |
| `11-Fichier-prospection.xlsx` | §9-7 | Cinquante lignes vides, scoring, pipeline, tableau de bord | Interne |
| `12-Formation-salarie-competent.docx` | §9-8 | Programme sur trois jours, objectifs, évaluation, mentions Qualiopi | **Non** — mentions à compléter |
| `13-Note-verification-reglementaire.docx` | §10 | État des vérifications, sources à ouvrir, procédure, journal | Interne |

### Annexes et pièces complémentaires

| Fichier | Rattachement | Nature | Diffusable |
|---|---|---|---|
| `14-Courrier-transmission-DREETS.docx` | Dossier IPRP | Lettre de transmission du dossier, avec notes de rédaction | Administratif — après complétion |
| `15-Note-information-CSE.docx` | Annexe 4 du contrat | Note remise au client pour consulter son instance, avec modèle d'extrait de procès-verbal | **Non** — suppose le récépissé obtenu |
| `16-Annexe1-Perimetre-prestations.docx` | Annexe 1 du contrat | Périmètre par formule, description de chaque prestation, obligations du client | **Non** — projet |
| `17-Annexe8-Donnees-personnelles.docx` | Annexe 8 du contrat | Catégories de données, engagements, durées, mesures de sécurité | **Non** — à valider par un juriste |
| `18-Modele-designation-salarie-competent.docx` | Annexe 5 du contrat | Modèle de désignation fourni au client, points de vigilance | Interne |
| `19-Registre-des-missions.xlsx` | Renouvellement quinquennal | Registre, synthèse annuelle et par spécialité, trame du rapport d'activité | Interne |

## Trois constats à trancher

**1. Aucune donnée réglementaire n'a pu être revérifiée.** La règle du §11 a été appliquée : les
huit points ouverts sont marqués non vérifiés, et les livrables ne contiennent aucun montant de
sanction ni aucun chiffre de subvention. Deux diapositives de l'argumentaire sont volontairement
vides pour cette raison. Voir `13-Note-verification-reglementaire.docx`.

**2. L'objectif de vingt clients dépasse la capacité d'une personne.** Vingt clients à douze
visites représentent 240 journées sur site, 300 journées préparation incluse, contre environ 198
journées réellement disponibles. Un intervenant seul soutient une quinzaine de clients au maximum.
Voir l'onglet « Capacité » de `08-Grille-tarifaire.xlsx`.

**3. La formule ESSENTIEL n'est pas rentable en l'état.** À 500 euros par mois pour douze visites,
elle dégage 120 euros de marge annuelle, soit 8 euros par jour mobilisé. Trois correctifs
possibles : réduire le nombre de visites, relever le prix, ou la réserver aux clients proches.
Voir l'onglet « Rentabilité » de `08-Grille-tarifaire.xlsx`.

## Régénérer les livrables

```bash
cd scripts && npm install        # docx, pptxgenjs
pip install openpyxl
./build-all.sh                   # régénère les dix-neuf fichiers
python3 qa.py                    # contrôle qualité : PDF, rendus, anomalies
```

`qa.py` échoue si un livrable contient un emoji, une anomalie de génération, une erreur de
formule, un glyphe non rendu, un double espace ou une espace avant une ponctuation française.
Il produit aussi un rendu image de chaque page.

Le module `helpers.js` porte les composants docx chartés (`P, H1, H2, H3, B, N, tbl, box, spacer,
pageBreak, cover, writeDoc`), sur le modèle du projet Territoire Prêt. `data.js` centralise les
données d'entreprise et les mentions d'avertissement normalisées.

## Charte

Calibri, navy `#0F2D4B`, bleu `#1F4E79`, or `#C9A66B`, crème `#FAF7F2`, bleu clair `#D9E2F3`,
rouge `#C00000`, vert `#2E6B3E`. Aucun emoji, acronymes en majuscules, pied de page
« ANDRAGOPS Académie · sujet » avec numérotation. Les documents sont en A4 portrait ; le format
16:9 s'applique au diaporama.
