#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
build_xlsx.py — Classeurs du projet « Préventeur à temps partagé ».
  08-Grille-tarifaire.xlsx     (CLAUDE.md §9 livrable 4)
  11-Fichier-prospection.xlsx  (CLAUDE.md §9 livrable 7)
Charte §2 : Calibri, navy 0F2D4B, bleu 1F4E79, or C9A66B, crème FAF7F2,
bleu clair D9E2F3, rouge C00000, vert 2E6B3E. Aucun emoji.
"""
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = '/home/user/operation-bouclier/preventeur-temps-partage'

NAVY, BLEU, OR, CREME, BLEUC, ROUGE, VERT, GRIS = (
    '0F2D4B', '1F4E79', 'C9A66B', 'FAF7F2', 'D9E2F3', 'C00000', '2E6B3E', '595959')

F = 'Calibri'
thin = Side(style='thin', color=BLEUC)
BORD = Border(left=thin, right=thin, top=thin, bottom=thin)
EUR = '#,##0" €"'
EUR2 = '#,##0.00" €"'
PCT = '0.0%'
NB1 = '0.0'

def hdr(ws, row, values, start=1, height=28):
    for i, v in enumerate(values):
        c = ws.cell(row=row, column=start + i, value=v)
        c.font = Font(name=F, bold=True, color='FFFFFF', size=10)
        c.fill = PatternFill('solid', fgColor=NAVY)
        c.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)
        c.border = BORD
    ws.row_dimensions[row].height = height

def titre(ws, row, txt, span=6, size=16):
    c = ws.cell(row=row, column=1, value=txt)
    c.font = Font(name=F, bold=True, color=NAVY, size=size)
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=span)
    ws.row_dimensions[row].height = 24

def stitre(ws, row, txt, span=6):
    c = ws.cell(row=row, column=1, value=txt)
    c.font = Font(name=F, bold=True, color=BLEU, size=12)
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=span)

def note(ws, row, txt, span=6, color=GRIS, bold=False, fill=None):
    c = ws.cell(row=row, column=1, value=txt)
    c.font = Font(name=F, italic=not bold, bold=bold, color=color, size=9)
    c.alignment = Alignment(wrap_text=True, vertical='top')
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=span)
    if fill:
        for i in range(1, span + 1):
            ws.cell(row=row, column=i).fill = PatternFill('solid', fgColor=fill)

def lbl(ws, row, col, txt, bold=True):
    c = ws.cell(row=row, column=col, value=txt)
    c.font = Font(name=F, bold=bold, color=NAVY, size=10)
    c.alignment = Alignment(wrap_text=True, vertical='center')
    c.border = BORD
    return c

def inp(ws, row, col, val, fmt=None):
    """Cellule de saisie : fond bleu clair."""
    c = ws.cell(row=row, column=col, value=val)
    c.font = Font(name=F, bold=True, color=NAVY, size=10)
    c.fill = PatternFill('solid', fgColor=BLEUC)
    c.alignment = Alignment(horizontal='center', vertical='center')
    c.border = BORD
    if fmt:
        c.number_format = fmt
    return c

def calc(ws, row, col, formula, fmt=None, bold=False, color='000000'):
    """Cellule calculée : fond crème."""
    c = ws.cell(row=row, column=col, value=formula)
    c.font = Font(name=F, bold=bold, color=color, size=10)
    c.fill = PatternFill('solid', fgColor=CREME)
    c.alignment = Alignment(horizontal='center', vertical='center')
    c.border = BORD
    if fmt:
        c.number_format = fmt
    return c

def txt(ws, row, col, val, fmt=None, align='left', bold=False, color='000000', fill=None):
    c = ws.cell(row=row, column=col, value=val)
    c.font = Font(name=F, bold=bold, color=color, size=10)
    c.alignment = Alignment(horizontal=align, vertical='center', wrap_text=(align == 'left'))
    c.border = BORD
    if fmt:
        c.number_format = fmt
    if fill:
        c.fill = PatternFill('solid', fgColor=fill)
    return c

def widths(ws, spec):
    for col, w in spec.items():
        ws.column_dimensions[col].width = w


# =====================================================================
# CLASSEUR 1 — GRILLE TARIFAIRE ET RENTABILITÉ
# =====================================================================
def grille_tarifaire():
    wb = Workbook()

    # ---------------------------------------------------------- Lisez-moi
    ws = wb.active
    ws.title = 'Lisez-moi'
    widths(ws, {'A': 100})
    titre(ws, 1, 'Grille tarifaire et rentabilité — Préventeur à temps partagé', span=1, size=18)
    r = 3
    for t in [
        ('Objet du classeur', True),
        ('Ce classeur sert à fixer les prix de l\'abonnement, à vérifier que chaque formule est rentable, et à mesurer '
         'la capacité réellement disponible pour porter un portefeuille de clients.', False),
        ('', False),
        ('Comment l\'utiliser', True),
        ('Les cellules sur fond BLEU CLAIR sont des paramètres que vous modifiez. Les cellules sur fond CRÈME sont '
         'calculées : ne les écrasez pas. Commencez par l\'onglet « Paramètres », puis lisez « Capacité ».', False),
        ('', False),
        ('Avertissement sur les hypothèses de coût', True),
        ('Les coûts portés dans l\'onglet « Paramètres » sont des HYPOTHÈSES DE TRAVAIL, pas vos chiffres réels. '
         'Le coût jour de l\'intervenant, les frais de structure et le taux de frais de portage de la couveuse doivent '
         'être remplacés par vos données, à obtenir auprès de CRÉACITÉ et du cabinet comptable.', False),
        ('', False),
        ('Avertissement fiscal', True),
        ('Tous les montants sont hors taxes. Le régime de taxe sur la valeur ajoutée applicable à une prestation de '
         'conseil en prévention n\'est pas confirmé : l\'exonération dont bénéficient les actions de formation ne '
         's\'étend pas nécessairement au conseil. À valider avec le cabinet comptable avant tout devis.', False),
        ('', False),
        ('Le point à regarder en premier', True),
        ('L\'objectif de vingt clients sous contrat suppose 240 journées sur site par an, avant même le temps de '
         'préparation et de rédaction. C\'est plus qu\'une personne ne peut fournir. L\'onglet « Capacité » chiffre '
         'le nombre d\'intervenants nécessaires : c\'est une contrainte de recrutement, pas un détail de modélisation.', False),
    ]:
        note(ws, r, t[0], span=1, bold=t[1], color=NAVY if t[1] else GRIS)
        ws.row_dimensions[r].height = 15 if t[1] or not t[0] else 46
        r += 1

    # --------------------------------------------------------- Paramètres
    ws = wb.create_sheet('Paramètres')
    widths(ws, {'A': 52, 'B': 14, 'C': 62})
    titre(ws, 1, 'Paramètres', span=3, size=16)
    note(ws, 2, 'Cellules bleu clair : à renseigner. Cellules crème : calculées automatiquement.', span=3)

    stitre(ws, 4, 'Temps disponible', span=3)
    hdr(ws, 5, ['Paramètre', 'Valeur', 'Commentaire'])
    rows = [
        ('Jours calendaires', 365, 'inp', None, 'Constante.'),
        ('Samedis et dimanches', 104, 'inp', None, 'À ajuster si vous intervenez le samedi.'),
        ('Congés payés', 25, 'inp', None, 'En jours ouvrés.'),
        ('Jours fériés ouvrés', 8, 'inp', None, 'Moyenne pour l\'Alsace-Moselle, deux jours fériés supplémentaires inclus.'),
        ('Jours ouvrés théoriques', '=B6-B7-B8-B9', 'calc', '0', 'Calculé.'),
        ('Jours non facturables', 30, 'inp', None, 'Administration, prospection, formation continue, veille réglementaire.'),
        ('Jours disponibles pour la production', '=B10-B11', 'calc', '0', 'Base de tous les calculs de capacité.'),
    ]
    r = 6
    for label, val, kind, fmt, com in rows:
        lbl(ws, r, 1, label)
        (inp if kind == 'inp' else calc)(ws, r, 2, val, fmt)
        txt(ws, r, 3, com, color=GRIS)
        r += 1
    ws.cell(row=12, column=2).font = Font(name=F, bold=True, color=VERT, size=11)

    stitre(ws, 14, 'Charge par client', span=3)
    hdr(ws, 15, ['Paramètre', 'Valeur', 'Commentaire'])
    rows = [
        ('Visites sur site par client et par an', 12, 'inp', '0', 'Une journée par mois, conformément à l\'offre.'),
        ('Coefficient de préparation et de rédaction', 0.25, 'inp', PCT,
         'Temps hors site par journée facturée : relevé de visite, mise à jour documentaire, échanges.'),
        ('Charge totale par client, en jours', '=B16*(1+B17)', 'calc', NB1, 'Calculé. C\'est le vrai coût en temps d\'un client.'),
        ('Capacité maximale par intervenant, en clients', '=ROUNDDOWN(B12/B18,0)', 'calc', '0',
         'Plafond théorique, sans aucune activité de formation en parallèle.'),
    ]
    r = 16
    for label, val, kind, fmt, com in rows:
        lbl(ws, r, 1, label)
        (inp if kind == 'inp' else calc)(ws, r, 2, val, fmt)
        txt(ws, r, 3, com, color=GRIS)
        r += 1
    ws.cell(row=19, column=2).font = Font(name=F, bold=True, color=ROUGE, size=11)

    stitre(ws, 21, 'Coûts — hypothèses à remplacer par vos données réelles', span=3)
    hdr(ws, 22, ['Paramètre', 'Valeur', 'Commentaire'])
    rows = [
        ('Coût journalier chargé de l\'intervenant', 320, EUR, 'HYPOTHÈSE. Rémunération chargée ramenée à la journée travaillée. À valider avec le cabinet comptable.'),
        ('Frais de déplacement par visite', 40, EUR, 'HYPOTHÈSE. Moyenne pour le Bas-Rhin. À ajuster selon le rayon d\'intervention.'),
        ('Frais de structure annuels', 6000, EUR, 'HYPOTHÈSE. Assurance, outils, documentation, communication, comptabilité.'),
        ('Taux de frais de portage', 0.10, PCT, 'HYPOTHÈSE. Retenue de la couveuse sur le chiffre d\'affaires. À CONFIRMER AUPRÈS DE CRÉACITÉ.'),
    ]
    r = 23
    for label, val, fmt, com in rows:
        lbl(ws, r, 1, label)
        inp(ws, r, 2, val, fmt)
        txt(ws, r, 3, com, color=ROUGE if 'CONFIRMER' in com else GRIS)
        r += 1

    # ----------------------------------------------------------- Grille
    ws = wb.create_sheet('Grille tarifaire')
    widths(ws, {'A': 16, 'B': 11, 'C': 11, 'D': 11, 'E': 15, 'F': 16, 'G': 16, 'H': 13})
    titre(ws, 1, 'Grille tarifaire par palier d\'effectif', span=8, size=16)
    note(ws, 2, 'Prix hors taxes. Les paliers reprennent le cadrage projet : de 500 à 900 euros par mois selon la taille.', span=8)
    hdr(ws, 4, ['Formule', 'Effectif min', 'Effectif max', 'Visites par an',
                'Prix mensuel', 'Prix annuel', 'Prix par journée', 'Charge en jours'])
    formules = [('ESSENTIEL', 20, 49, 12, 500), ('RENFORCÉ', 50, 99, 12, 700), ('INTÉGRAL', 100, 150, 12, 900)]
    r = 5
    for nom, emin, emax, vis, prix in formules:
        txt(ws, r, 1, nom, bold=True, color=NAVY)
        inp(ws, r, 2, emin, '0'); inp(ws, r, 3, emax, '0'); inp(ws, r, 4, vis, '0')
        inp(ws, r, 5, prix, EUR)
        calc(ws, r, 6, f'=E{r}*12', EUR, bold=True, color=NAVY)
        calc(ws, r, 7, f'=F{r}/D{r}', EUR2)
        calc(ws, r, 8, f"=D{r}*(1+Paramètres!$B$17)", NB1)
        r += 1
    r += 1
    stitre(ws, r, 'Prestations hors abonnement', span=8); r += 1
    hdr(ws, r, ['Prestation', 'Unité', '', '', 'Prix', '', 'Commentaire', ''])
    r += 1
    for nom, unite, com in [
        ('Journée supplémentaire', 'la journée', 'Au-delà des douze journées incluses.'),
        ('Intervention après un événement grave', 'la journée', 'Hors abonnement, sur devis.'),
        ('Audit d\'entrée seul, sans abonnement', 'forfait', 'Porte d\'entrée commerciale possible.'),
        ('Formation du salarié compétent', 'trois jours', 'Convention distincte, choix du prestataire libre.'),
    ]:
        txt(ws, r, 1, nom, bold=True, color=NAVY)
        txt(ws, r, 2, unite, align='center')
        txt(ws, r, 5, 'à définir', align='center', bold=True, color=ROUGE)
        txt(ws, r, 7, com, color=GRIS)
        r += 1
    r += 1
    note(ws, r, 'Les prix des prestations hors abonnement restent à arrêter. Ne pas les improviser en rendez-vous : '
                'une journée supplémentaire vendue moins cher que le prix par journée de l\'abonnement dévalorise l\'abonnement.', span=8)

    # ------------------------------------------------------- Rentabilité
    ws = wb.create_sheet('Rentabilité')
    widths(ws, {'A': 30, 'B': 15, 'C': 15, 'D': 15, 'E': 60})
    titre(ws, 1, 'Rentabilité par client', span=5, size=16)
    note(ws, 2, 'Marge sur coûts directs, avant frais de structure. Les frais de structure sont traités à l\'échelle du portefeuille.', span=5)
    hdr(ws, 4, ['Élément', 'ESSENTIEL', 'RENFORCÉ', 'INTÉGRAL', 'Mode de calcul'])
    # Lignes de l'onglet : 5 CA, 6 charge, 7 coût, 8 déplacements, 9 portage,
    # 10 marge, 11 taux, 12 marge par jour. G = ligne correspondante de « Grille tarifaire ».
    lignes = [
        ("Chiffre d'affaires annuel", "='Grille tarifaire'!$F${G}", EUR, 'Prix mensuel multiplié par douze.'),
        ('Charge en jours', "='Grille tarifaire'!$H${G}", NB1, 'Visites majorées du coefficient de préparation.'),
        ('Coût intervenant', '=-{c}6*Paramètres!$B$23', EUR, 'Charge en jours multipliée par le coût journalier chargé.'),
        ('Frais de déplacement', "=-'Grille tarifaire'!$D${G}*Paramètres!$B$24", EUR, 'Frais par visite multipliés par le nombre de visites.'),
        ('Frais de portage', '=-{c}5*Paramètres!$B$26', EUR, 'Taux de portage appliqué au chiffre d\'affaires.'),
        ('Marge sur coûts directs', '={c}5+{c}7+{c}8+{c}9', EUR, 'Chiffre d\'affaires diminué des trois postes de coût.'),
        ('Taux de marge', '={c}10/{c}5', PCT, 'Marge rapportée au chiffre d\'affaires.'),
        ('Marge par jour mobilisé', '={c}10/{c}6', EUR2, 'Indicateur de comparaison entre les formules.'),
    ]
    # colonne de l'onglet Rentabilité -> (lettre, ligne source dans Grille tarifaire)
    cols = {2: ('B', 5), 3: ('C', 6), 4: ('D', 7)}
    r = 5
    for label, formula, fmt, com in lignes:
        lbl(ws, r, 1, label)
        for ci, (cl, grow) in cols.items():
            fml = formula.replace('{c}', cl).replace('{G}', str(grow))
            bold = label.startswith('Marge sur') or label == 'Taux de marge'
            calc(ws, r, ci, fml, fmt, bold=bold, color=VERT if bold else '000000')
        txt(ws, r, 5, com, color=GRIS)
        r += 1
    note(ws, 14, 'Lire la dernière ligne avant les autres. La marge par jour mobilisé dit quelle formule mérite '
                 'l\'effort commercial : à charge en jours identique, la formule la mieux margée est celle qu\'il faut vendre en priorité.', span=5)

    stitre(ws, 16, 'Sensibilité au coût journalier', span=5)
    hdr(ws, 17, ['Élément', 'ESSENTIEL', 'RENFORCÉ', 'INTÉGRAL', 'Lecture'])
    lbl(ws, 18, 1, 'Coût journalier d\'équilibre')
    lbl(ws, 19, 1, 'Marge de sécurité sur le coût journalier')
    for ci, (cl, grow) in cols.items():
        calc(ws, 18, ci, f'=({cl}5+{cl}8+{cl}9)/{cl}6', EUR2, bold=True, color=NAVY)
        calc(ws, 19, ci, f'={cl}18-Paramètres!$B$23', EUR2, bold=True, color=ROUGE)
    txt(ws, 18, 5, 'Coût journalier au-delà duquel la formule devient déficitaire, frais de déplacement et de portage déduits.', color=GRIS)
    txt(ws, 19, 5, 'Écart entre ce seuil et le coût journalier retenu en paramètre. Un écart faible signifie une formule sans marge de manœuvre.', color=GRIS)
    note(ws, 21, 'Point d\'attention. Avec les hypothèses actuelles, la formule ESSENTIEL à 500 euros par mois pour douze '
                 'visites ne dégage presque aucune marge : le seuil d\'équilibre du coût journalier est à peine supérieur au coût retenu. '
                 'Trois correctifs possibles : ramener cette formule à huit ou neuf visites annuelles, relever son prix, '
                 'ou la réserver aux entreprises proches géographiquement pour réduire les frais de déplacement. '
                 'À trancher avant d\'imprimer une plaquette tarifaire.', span=5)
    ws.row_dimensions[21].height = 62

    # --------------------------------------------------------- Capacité
    ws = wb.create_sheet('Capacité')
    widths(ws, {'A': 46, 'B': 16, 'C': 62})
    titre(ws, 1, 'Capacité et dimensionnement de l\'équipe', span=3, size=16)
    note(ws, 2, 'Onglet le plus important du classeur. Il confronte l\'objectif de portefeuille à la ressource humaine réellement disponible.', span=3)

    stitre(ws, 4, 'Objectif de portefeuille', span=3)
    hdr(ws, 5, ['Élément', 'Valeur', 'Commentaire'])
    lbl(ws, 6, 1, 'Clients visés — objectif du cadrage projet'); inp(ws, 6, 2, 20, '0')
    txt(ws, 6, 3, 'Objectif inscrit au cadrage : vingt clients sous contrat.', color=GRIS)
    lbl(ws, 7, 1, 'Journées sur site correspondantes'); calc(ws, 7, 2, '=B6*Paramètres!$B$16', '0')
    txt(ws, 7, 3, 'Vingt clients multipliés par douze visites.', color=GRIS)
    lbl(ws, 8, 1, 'Charge totale, préparation incluse'); calc(ws, 8, 2, '=B6*Paramètres!$B$18', NB1)
    txt(ws, 8, 3, 'C\'est le chiffre à comparer aux jours disponibles.', color=GRIS)
    lbl(ws, 9, 1, 'Jours disponibles pour un intervenant'); calc(ws, 9, 2, '=Paramètres!$B$12', '0')
    txt(ws, 9, 3, 'Reporté de l\'onglet Paramètres.', color=GRIS)
    lbl(ws, 10, 1, 'Taux d\'occupation d\'un seul intervenant')
    calc(ws, 10, 2, '=B8/B9', PCT, bold=True, color=ROUGE)
    txt(ws, 10, 3, 'Au-delà de cent pour cent, l\'objectif est hors d\'atteinte à une seule personne.', color=ROUGE, bold=True)
    lbl(ws, 11, 1, 'Intervenants nécessaires')
    calc(ws, 11, 2, '=ROUNDUP(B8/B9,0)', '0', bold=True, color=ROUGE)
    txt(ws, 11, 3, 'Arrondi au supérieur. Contrainte de recrutement à intégrer au plan de développement.', color=GRIS)
    lbl(ws, 12, 1, 'Portefeuille soutenable à une personne')
    calc(ws, 12, 2, '=ROUNDDOWN(B9/Paramètres!$B$18,0)', '0', bold=True, color=VERT)
    txt(ws, 12, 3, 'Nombre de clients qu\'un intervenant seul peut réellement suivre, sans aucune formation en parallèle.', color=GRIS)
    lbl(ws, 13, 1, 'Diagnostic')
    calc(ws, 13, 2, '=IF(B10>1,"CAPACITÉ DÉPASSÉE","SOUTENABLE")', None, bold=True, color=ROUGE)
    txt(ws, 13, 3, 'Se met à jour automatiquement si vous modifiez l\'objectif ou les paramètres de temps.', color=GRIS)

    stitre(ws, 15, 'Que faire de ce constat', span=3)
    for i, t in enumerate([
        'Première option : viser un portefeuille soutenable à une personne, environ treize clients, et atteindre '
        'le chiffre d\'affaires cible en montant en gamme plutôt qu\'en nombre.',
        'Deuxième option : réduire le nombre de visites incluses pour les petites structures. Une formule à huit '
        'visites annuelles pour les entreprises de vingt à trente salariés libère de la capacité sans casser le prix.',
        'Troisième option : recruter ou associer un second intervenant, ce qui suppose que lui aussi soit enregistré '
        'comme intervenant en prévention des risques professionnels. Le délai d\'enregistrement devient alors un '
        'préalable au développement.',
        'Quatrième option : sortir la formation du périmètre de l\'intervenant et la confier aux deux autres associés, '
        'pour concentrer le temps enregistré sur les missions de conseil.',
    ]):
        note(ws, 16 + i, t, span=3)
        ws.row_dimensions[16 + i].height = 30

    # ------------------------------------------------------ Portefeuille
    ws = wb.create_sheet('Portefeuille')
    widths(ws, {'A': 26, 'B': 14, 'C': 16, 'D': 16, 'E': 16, 'F': 16})
    titre(ws, 1, 'Simulation de portefeuille', span=6, size=16)
    note(ws, 2, 'Renseignez le nombre de clients par formule en colonne B. Tout le reste se calcule.', span=6)
    hdr(ws, 4, ['Formule', 'Nombre de clients', 'Chiffre d\'affaires', 'Charge en jours', 'Marge sur coûts directs', 'Part du CA'])
    src = {5: ('B', 5), 6: ('C', 6), 7: ('D', 7)}
    r = 5
    for nom, (col, gr) in zip(['ESSENTIEL', 'RENFORCÉ', 'INTÉGRAL'], src.values()):
        txt(ws, r, 1, nom, bold=True, color=NAVY)
        inp(ws, r, 2, {5: 8, 6: 4, 7: 1}[r], '0')
        calc(ws, r, 3, f"=B{r}*'Grille tarifaire'!$F${gr}", EUR)
        calc(ws, r, 4, f"=B{r}*'Grille tarifaire'!$H${gr}", NB1)
        calc(ws, r, 5, f"=B{r}*Rentabilité!{col}10", EUR)
        calc(ws, r, 6, f"=IF($C$8=0,0,C{r}/$C$8)", PCT)
        r += 1
    lbl(ws, 8, 1, 'Total')
    for col, fmt in [(2, '0'), (3, EUR), (4, NB1), (5, EUR), (6, PCT)]:
        c = calc(ws, 8, col, f'=SUM({get_column_letter(col)}5:{get_column_letter(col)}7)', fmt, bold=True, color=NAVY)
        c.fill = PatternFill('solid', fgColor=BLEUC)

    stitre(ws, 10, 'Contrôles', span=6)
    hdr(ws, 11, ['Indicateur', 'Valeur', 'Seuil', 'Verdict', '', ''])
    lbl(ws, 12, 1, 'Taux d\'occupation de la capacité')
    calc(ws, 12, 2, '=D8/Paramètres!$B$12', PCT, bold=True)
    txt(ws, 12, 3, '100 %', align='center', color=GRIS)
    calc(ws, 12, 4, '=IF(B12>1,"CAPACITÉ DÉPASSÉE","OK")', None, bold=True, color=ROUGE)
    lbl(ws, 13, 1, 'Frais de structure annuels')
    calc(ws, 13, 2, '=-Paramètres!$B$25', EUR)
    lbl(ws, 14, 1, 'Marge nette du portefeuille')
    calc(ws, 14, 2, '=E8+B13', EUR, bold=True, color=VERT)
    calc(ws, 14, 4, '=IF(B14>0,"RENTABLE","DÉFICITAIRE")', None, bold=True, color=VERT)
    lbl(ws, 15, 1, 'Clients nécessaires pour couvrir les frais de structure')
    calc(ws, 15, 2, '=IF(B8=0,0,ROUNDUP(Paramètres!$B$25/(E8/B8),0))', '0', bold=True)
    txt(ws, 15, 3, 'seuil', align='center', color=GRIS)

    stitre(ws, 17, 'Scénarios', span=6)
    hdr(ws, 18, ['Scénario', 'Clients', 'Chiffre d\'affaires estimé', 'Charge en jours', 'Occupation', 'Verdict'])
    r = 19
    for nom, n in [('Démarrage', 3), ('Fin d\'année 1', 6), ('Année 2', 10), ('Cible du cadrage', 20)]:
        txt(ws, r, 1, nom, bold=True, color=NAVY)
        inp(ws, r, 2, n, '0')
        calc(ws, r, 3, f"=B{r}*AVERAGE('Grille tarifaire'!$F$5:$F$7)", EUR)
        calc(ws, r, 4, f'=B{r}*Paramètres!$B$18', NB1)
        calc(ws, r, 5, f'=D{r}/Paramètres!$B$12', PCT, bold=True)
        calc(ws, r, 6, f'=IF(E{r}>1,"HORS CAPACITÉ",IF(E{r}>0.85,"TENDU","OK"))', None, bold=True)
        r += 1
    note(ws, 24, 'Le chiffre d\'affaires des scénarios utilise le prix annuel moyen des trois formules. Il donne un ordre '
                 'de grandeur, pas une prévision : le mix réel de votre portefeuille changera le résultat.', span=6)

    for s in wb.worksheets:
        s.sheet_view.showGridLines = False
        if s.title not in ('Lisez-moi',):
            s.freeze_panes = 'A5'
    wb.save(f'{OUT}/08-Grille-tarifaire.xlsx')
    print('OK  08-Grille-tarifaire.xlsx')


# =====================================================================
# CLASSEUR 2 — FICHIER DE PROSPECTION
# =====================================================================
NROWS = 50

def prospection():
    wb = Workbook()

    # ---------------------------------------------------------- Lisez-moi
    ws = wb.active
    ws.title = 'Lisez-moi'
    widths(ws, {'A': 100})
    titre(ws, 1, 'Fichier de prospection — PME du Bas-Rhin de 20 à 150 salariés', span=1, size=18)
    r = 3
    blocs = [
        ('Pourquoi les cinquante lignes sont vides', True),
        ('Le cadrage projet demande une liste de cinquante entreprises cibles. Cette liste n\'est pas pré-remplie, et '
         'ce n\'est pas un oubli : inventer des raisons sociales, des effectifs ou des noms de dirigeants produirait '
         'un fichier faux, inexploitable et juridiquement risqué. La structure, le scoring et le tableau de bord sont '
         'en place ; la matière doit venir de sources vérifiables.', False),
        ('', False),
        ('Où trouver la matière', True),
        ('Base SIRENE, diffusée par l\'annuaire des entreprises de l\'État : recherche par activité, par département et '
         'par tranche d\'effectif salarié. C\'est la source de référence, gratuite, et elle donne le SIRET et le code d\'activité.', False),
        ('Chambre de commerce et d\'industrie Alsace Eurométropole et chambre de métiers : annuaires d\'entreprises locales.', False),
        ('Fédérations professionnelles de branche : listes d\'adhérents, souvent publiques.', False),
        ('Presse économique régionale : implantations, extensions, recrutements, autant de signaux d\'un besoin en prévention.', False),
        ('Votre portefeuille de formation existant : ce sont les prospects les mieux qualifiés, puisque vous connaissez '
         'déjà leur organisation et qu\'ils vous ont déjà acheté quelque chose.', False),
        ('', False),
        ('Quelles activités viser en priorité', True),
        ('Industrie manufacturière, agroalimentaire, travail des métaux, plasturgie, logistique et entreposage, bâtiment '
         'et travaux publics, propreté, aide à domicile et hébergement médico-social. Ces secteurs cumulent une '
         'sinistralité élevée et une faible probabilité de disposer d\'un service dédié à la santé et à la sécurité.', False),
        ('', False),
        ('Protection des données', True),
        ('Un fichier de prospection contenant des noms et des coordonnées professionnelles de personnes physiques '
         'constitue un traitement de données à caractère personnel. Prévoyez une information des personnes démarchées, '
         'une durée de conservation, et la suppression sur demande. À cadrer avant de commencer la collecte.', False),
        ('', False),
        ('Comment utiliser le classeur', True),
        ('Onglet « Cibles » : une ligne par entreprise. Renseignez les quatre notes de 1 à 5, le score se calcule. '
         'Choisissez le statut dans la liste déroulante : la probabilité et la valeur pondérée suivent. '
         'Onglet « Tableau de bord » : suivi consolidé, à lire une fois par semaine.', False),
    ]
    for t, bold in blocs:
        note(ws, r, t, span=1, bold=bold, color=NAVY if bold else GRIS)
        ws.row_dimensions[r].height = 15 if bold or not t else 44
        r += 1

    # ---------------------------------------------------------- Scoring
    ws = wb.create_sheet('Scoring')
    widths(ws, {'A': 26, 'B': 12, 'C': 64})
    titre(ws, 1, 'Méthode de scoring', span=3, size=16)
    note(ws, 2, 'Quatre critères notés de 1 à 5, pondérés. Le score final va de 1 à 5. Méthode ANDRAGOPS, sans valeur normative.', span=3)
    hdr(ws, 4, ['Critère', 'Poids', 'Comment noter'])
    crit = [
        ('Taille', 0.30, '5 pour 100 à 150 salariés, 4 pour 70 à 99, 3 pour 50 à 69, 2 pour 35 à 49, 1 pour 20 à 34. '
                         'La taille commande à la fois le besoin et la capacité à payer.'),
        ('Exposition', 0.30, '5 pour une industrie ou un chantier à forte sinistralité, 3 pour une activité mixte, '
                             '1 pour un environnement tertiaire.'),
        ('Accessibilité', 0.20, '5 si vous avez déjà un contact direct chez le dirigeant, 3 si vous avez un contact indirect '
                                'ou une recommandation, 1 si l\'entrée est à créer entièrement.'),
        ('Urgence', 0.20, '5 si un accident récent, un contrôle annoncé ou un document unique manifestement périmé est connu, '
                          '3 si le besoin est probable, 1 si rien ne presse.'),
    ]
    r = 5
    for nom, poids, com in crit:
        txt(ws, r, 1, nom, bold=True, color=NAVY)
        inp(ws, r, 2, poids, PCT)
        txt(ws, r, 3, com, color=GRIS)
        r += 1
    lbl(ws, 9, 1, 'Total')
    c = calc(ws, 9, 2, '=SUM(B5:B8)', PCT, bold=True, color=NAVY); c.fill = PatternFill('solid', fgColor=BLEUC)

    stitre(ws, 11, 'Lecture du score', span=3)
    hdr(ws, 12, ['Score', 'Priorité', 'Conduite à tenir'])
    for i, (s, p, c_) in enumerate([
        ('4,0 et plus', 'Priorité 1', 'Contact direct sous quinze jours. Préparer un argumentaire adapté au secteur.'),
        ('3,0 à 3,9', 'Priorité 2', 'Contact dans le trimestre. Chercher d\'abord une recommandation.'),
        ('2,0 à 2,9', 'Priorité 3', 'Entretenir par une action de communication, sans effort commercial direct.'),
        ('Moins de 2,0', 'À écarter', 'Ne pas y consacrer de temps. Réévaluer si la situation change.'),
    ]):
        txt(ws, 13 + i, 1, s, bold=True, color=NAVY)
        txt(ws, 13 + i, 2, p, align='center', bold=True)
        txt(ws, 13 + i, 3, c_, color=GRIS)

    stitre(ws, 18, 'Valeur annuelle par formule', span=3)
    note(ws, 19, 'Table de correspondance utilisée par l\'onglet Cibles. Doit rester alignée sur la grille tarifaire.', span=3)
    hdr(ws, 20, ['Formule', 'Valeur annuelle', 'Effectif correspondant'])
    for i, (nom, val, eff) in enumerate([('ESSENTIEL', 6000, 'De 20 à 49 salariés'),
                                         ('RENFORCÉ', 8400, 'De 50 à 99 salariés'),
                                         ('INTÉGRAL', 10800, 'De 100 à 150 salariés')]):
        txt(ws, 21 + i, 1, nom, bold=True, color=NAVY)
        inp(ws, 21 + i, 2, val, EUR)
        txt(ws, 21 + i, 3, eff, color=GRIS)

    # ---------------------------------------------------------- Pipeline
    ws = wb.create_sheet('Pipeline')
    widths(ws, {'A': 24, 'B': 14, 'C': 14, 'D': 18, 'E': 52})
    titre(ws, 1, 'Étapes du pipeline', span=5, size=16)
    note(ws, 2, 'La probabilité sert à pondérer le pipeline. Elle est indicative et doit être révisée après les premiers mois.', span=5)
    hdr(ws, 4, ['Statut', 'Probabilité', 'Nombre', 'Valeur pondérée', 'Définition'])
    etapes = [
        ('À qualifier', 0.00, 'Identifiée, pas encore travaillée.'),
        ('Contacté', 0.05, 'Premier contact passé, sans rendez-vous obtenu.'),
        ('Rendez-vous fixé', 0.15, 'Rendez-vous de découverte planifié.'),
        ('Découverte faite', 0.25, 'Besoin qualifié, décideur identifié, budget évoqué.'),
        ('Audit proposé', 0.40, 'Proposition d\'audit d\'entrée remise.'),
        ('Proposition remise', 0.55, 'Proposition d\'abonnement annuel remise et chiffrée.'),
        ('Avis CSE en cours', 0.75, 'Le client a engagé la consultation de son instance. Préalable légal au recours externe.'),
        ('Signé', 1.00, 'Contrat annuel signé.'),
        ('Perdu', 0.00, 'Renoncement du prospect ou choix d\'un concurrent. Noter le motif.'),
        ('Reporté', 0.05, 'Intérêt confirmé, décision différée. Relance datée.'),
    ]
    r = 5
    for nom, prob, defn in etapes:
        txt(ws, r, 1, nom, bold=True, color=NAVY)
        inp(ws, r, 2, prob, PCT)
        calc(ws, r, 3, f'=COUNTIF(Cibles!$S$3:$S${NROWS + 2},A{r})', '0')
        calc(ws, r, 4, f'=SUMIF(Cibles!$S$3:$S${NROWS + 2},A{r},Cibles!$W$3:$W${NROWS + 2})', EUR)
        txt(ws, r, 5, defn, color=GRIS)
        r += 1
    lbl(ws, 15, 1, 'Total')
    for col, fmt in [(3, '0'), (4, EUR)]:
        c = calc(ws, 15, col, f'=SUM({get_column_letter(col)}5:{get_column_letter(col)}14)', fmt, bold=True, color=NAVY)
        c.fill = PatternFill('solid', fgColor=BLEUC)
    note(ws, 17, 'L\'étape « Avis CSE en cours » n\'est pas une formalité commerciale : l\'avis du comité social et '
                 'économique est un préalable légal au recours à un intervenant extérieur. Un dossier qui saute cette '
                 'étape n\'est pas signable.', span=5)

    # ------------------------------------------------------------ Cibles
    ws = wb.create_sheet('Cibles')
    cols = [
        ('Raison sociale', 30), ('SIRET', 16), ('Code NAF', 11), ('Activité', 26), ('Effectif', 10),
        ('Commune', 18), ('Code postal', 11), ('Contact', 20), ('Fonction', 18), ('Téléphone', 15),
        ('Courriel', 26), ('Source', 16),
        ('Note taille', 9), ('Note exposition', 11), ('Note accessibilité', 12), ('Note urgence', 10),
        ('Score', 9), ('Priorité', 12),
        ('Statut', 20), ('Formule visée', 14), ('Valeur annuelle', 14), ('Probabilité', 11), ('Valeur pondérée', 14),
        ('Prochaine action', 26), ('Date prochaine action', 15), ('Observations', 34),
    ]
    titre(ws, 1, 'Cibles — PME du Bas-Rhin de 20 à 150 salariés', span=len(cols), size=16)
    hdr(ws, 2, [c[0] for c in cols], height=34)
    for i, (_, w) in enumerate(cols, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w

    # M..P = notes (13..16), Q = score(17), R = priorité(18), S..W = pipeline(19..23)
    for r in range(3, NROWS + 3):
        for i in range(1, len(cols) + 1):
            L = get_column_letter(i)
            c = ws.cell(row=r, column=i)
            c.border = BORD
            c.font = Font(name=F, size=10)
            c.alignment = Alignment(vertical='center', wrap_text=(i in (4, 24, 26)))
            if i in (13, 14, 15, 16, 19, 20):
                c.fill = PatternFill('solid', fgColor=BLEUC)
                c.alignment = Alignment(horizontal='center', vertical='center')
            if r % 2 == 1 and i not in (13, 14, 15, 16, 19, 20):
                c.fill = PatternFill('solid', fgColor=CREME)
        ws.cell(row=r, column=5).number_format = '0'
        # Score pondéré
        ws.cell(row=r, column=17,
                value=f'=IF(COUNT(M{r}:P{r})<4,"",ROUND(M{r}*Scoring!$B$5+N{r}*Scoring!$B$6'
                      f'+O{r}*Scoring!$B$7+P{r}*Scoring!$B$8,2))').number_format = '0.00'
        ws.cell(row=r, column=18,
                value=f'=IF(Q{r}="","",IF(Q{r}>=4,"Priorité 1",IF(Q{r}>=3,"Priorité 2",'
                      f'IF(Q{r}>=2,"Priorité 3","À écarter"))))')
        ws.cell(row=r, column=21,
                value=f'=IFERROR(VLOOKUP(T{r},Scoring!$A$21:$B$23,2,FALSE),"")').number_format = EUR
        ws.cell(row=r, column=22,
                value=f'=IFERROR(VLOOKUP(S{r},Pipeline!$A$5:$B$14,2,FALSE),"")').number_format = PCT
        ws.cell(row=r, column=23,
                value=f'=IF(OR(U{r}="",V{r}=""),"",U{r}*V{r})').number_format = EUR
        for i in (17, 18, 21, 22, 23):
            c = ws.cell(row=r, column=i)
            c.font = Font(name=F, size=10, bold=(i in (17, 23)), color=NAVY if i in (17, 23) else '000000')
            c.alignment = Alignment(horizontal='center', vertical='center')
        ws.cell(row=r, column=25).number_format = 'DD/MM/YYYY'

    dv_statut = DataValidation(type='list', formula1='Pipeline!$A$5:$A$14', allow_blank=True,
                               showDropDown=False, errorTitle='Statut invalide',
                               error='Choisir un statut dans la liste.')
    ws.add_data_validation(dv_statut)
    dv_statut.add(f'S3:S{NROWS + 2}')
    dv_form = DataValidation(type='list', formula1='Scoring!$A$21:$A$23', allow_blank=True, showDropDown=False)
    ws.add_data_validation(dv_form)
    dv_form.add(f'T3:T{NROWS + 2}')
    dv_note = DataValidation(type='whole', operator='between', formula1='1', formula2='5', allow_blank=True,
                             errorTitle='Note invalide', error='Noter de 1 à 5.')
    ws.add_data_validation(dv_note)
    dv_note.add(f'M3:P{NROWS + 2}')
    ws.freeze_panes = 'B3'
    ws.auto_filter.ref = f'A2:Z{NROWS + 2}'

    # ---------------------------------------------------- Tableau de bord
    ws = wb.create_sheet('Tableau de bord')
    widths(ws, {'A': 44, 'B': 18, 'C': 58})
    titre(ws, 1, 'Tableau de bord commercial', span=3, size=16)
    note(ws, 2, 'Tout se calcule depuis l\'onglet Cibles. À lire une fois par semaine.', span=3)

    stitre(ws, 4, 'Volume', span=3)
    hdr(ws, 5, ['Indicateur', 'Valeur', 'Lecture'])
    C0, C1 = f'Cibles!$A$3:$A${NROWS + 2}', f'Cibles!$P$3:$P${NROWS + 2}'
    ind = [
        ('Cibles identifiées', f'=COUNTA({C0})', '0', 'Objectif du cadrage : cinquante.'),
        ('Cibles notées', f'=COUNT(Cibles!$Q$3:$Q${NROWS + 2})', '0', 'Une cible non notée ne se priorise pas.'),
        ('Priorité 1', f'=COUNTIF(Cibles!$R$3:$R${NROWS + 2},"Priorité 1")', '0', 'Cœur de l\'effort commercial.'),
        ('Priorité 2', f'=COUNTIF(Cibles!$R$3:$R${NROWS + 2},"Priorité 2")', '0', 'Second cercle.'),
        ('Contacts engagés', f'=COUNTA(Cibles!$S$3:$S${NROWS + 2})-COUNTIF(Cibles!$S$3:$S${NROWS + 2},"À qualifier")', '0',
         'Cibles sorties du statut initial.'),
        ('Contrats signés', f'=COUNTIF(Cibles!$S$3:$S${NROWS + 2},"Signé")', '0', 'Objectif du cadrage : vingt, sous réserve de la capacité.'),
        ('Affaires perdues', f'=COUNTIF(Cibles!$S$3:$S${NROWS + 2},"Perdu")', '0', 'Noter systématiquement le motif en observations.'),
    ]
    r = 6
    for label, fml, fmt, com in ind:
        lbl(ws, r, 1, label); calc(ws, r, 2, fml, fmt, bold=True, color=NAVY); txt(ws, r, 3, com, color=GRIS)
        r += 1

    stitre(ws, 14, 'Valeur', span=3)
    hdr(ws, 15, ['Indicateur', 'Valeur', 'Lecture'])
    ind2 = [
        ('Chiffre d\'affaires annuel signé', f'=SUMIF(Cibles!$S$3:$S${NROWS + 2},"Signé",Cibles!$U$3:$U${NROWS + 2})', EUR,
         'Récurrent acquis pour les douze mois suivants.'),
        ('Pipeline pondéré', f'=SUM(Cibles!$W$3:$W${NROWS + 2})', EUR, 'Somme des valeurs pondérées par la probabilité d\'étape.'),
        ('Pipeline brut hors signés', f'=SUMIF(Cibles!$S$3:$S${NROWS + 2},"<>Signé",Cibles!$U$3:$U${NROWS + 2})', EUR,
         'Potentiel théorique, à ne pas confondre avec une prévision.'),
        ('Objectif de chiffre d\'affaires récurrent', 120000, EUR, 'Borne basse du cadrage projet. Modifiable.'),
        ('Écart à l\'objectif', '=B16-B19', EUR, 'Négatif tant que l\'objectif n\'est pas atteint.'),
        ('Taux d\'atteinte', '=IF(B19=0,0,B16/B19)', PCT, 'Chiffre d\'affaires signé rapporté à l\'objectif.'),
    ]
    r = 16
    for label, fml, fmt, com in ind2:
        lbl(ws, r, 1, label)
        (inp if isinstance(fml, int) else calc)(ws, r, 2, fml, fmt)
        ws.cell(row=r, column=2).font = Font(name=F, bold=True, color=NAVY, size=10)
        txt(ws, r, 3, com, color=GRIS)
        r += 1

    stitre(ws, 23, 'Capacité', span=3)
    hdr(ws, 24, ['Indicateur', 'Valeur', 'Lecture'])
    lbl(ws, 25, 1, 'Journées mobilisées par les contrats signés')
    calc(ws, 25, 2, '=B11*15', NB1)
    txt(ws, 25, 3, 'Quinze journées par client, préparation incluse. Voir la grille tarifaire pour le détail du calcul.', color=GRIS)
    lbl(ws, 26, 1, 'Part de la capacité annuelle consommée')
    calc(ws, 26, 2, '=B25/198', PCT, bold=True, color=ROUGE)
    txt(ws, 26, 3, 'Sur une base de 198 journées disponibles pour un intervenant.', color=GRIS)
    lbl(ws, 27, 1, 'Alerte de capacité')
    calc(ws, 27, 2, '=IF(B26>0.85,"SATURATION PROCHE","OK")', None, bold=True, color=ROUGE)
    txt(ws, 27, 3, 'Au-delà de quatre-vingt-cinq pour cent, arrêter la prospection ou recruter un second intervenant enregistré.', color=GRIS)
    note(ws, 29, 'Ce bloc reprend les hypothèses de la grille tarifaire sans lien entre les deux fichiers. Si vous modifiez '
                 'les paramètres de temps dans la grille tarifaire, corrigez ici les valeurs 15 et 198.', span=3)

    for s in wb.worksheets:
        s.sheet_view.showGridLines = False
    wb.save(f'{OUT}/11-Fichier-prospection.xlsx')
    print('OK  11-Fichier-prospection.xlsx')


# =====================================================================
# CLASSEUR 3 — REGISTRE DES MISSIONS
# =====================================================================
NMISS = 120

def registre_missions():
    wb = Workbook()

    ws = wb.active
    ws.title = 'Lisez-moi'
    widths(ws, {'A': 100})
    titre(ws, 1, 'Registre des missions d\'intervenant en prévention des risques professionnels', span=1, size=17)
    r = 3
    for t, bold in [
        ('Pourquoi ce registre existe', True),
        ('L\'enregistrement comme intervenant en prévention des risques professionnels est délivré pour cinq ans. '
         'Au renouvellement, un rapport d\'activité portant sur les cinq dernières années est demandé. Ce registre sert '
         'à le produire en une heure plutôt qu\'à le reconstituer de mémoire.', False),
        ('', False),
        ('Quand le renseigner', True),
        ('Le soir même de chaque intervention. Une ligne renseignée trois mois plus tard est une ligne fausse : la durée '
         'est arrondie, l\'objet devient vague, et le livrable n\'est plus identifié.', False),
        ('', False),
        ('Ce qu\'il faut y mettre', True),
        ('Toutes les interventions relevant de la mission d\'intervenant, y compris celles qui ne sont pas facturées : '
         'un diagnostic offert, un appui téléphonique long, une réunion avec un comité social et économique. '
         'Le rapport d\'activité porte sur l\'activité, pas sur le chiffre d\'affaires.', False),
        ('', False),
        ('Ce qu\'il ne faut pas y mettre', True),
        ('Aucune donnée nominative concernant un salarié d\'une entreprise cliente. La colonne « Objet » décrit la mission, '
         'pas les personnes. Un registre de suivi d\'activité n\'a pas vocation à contenir de données personnelles.', False),
        ('', False),
        ('Les domaines et spécialités', True),
        ('Les colonnes « Domaine » et « Spécialité » doivent reprendre exactement les mentions portées sur votre récépissé '
         'd\'enregistrement. Elles permettent de démontrer, au renouvellement, que vous avez effectivement exercé dans le '
         'périmètre qui vous a été reconnu. Une spécialité jamais exercée en cinq ans se remarque.', False),
    ]:
        note(ws, r, t, span=1, bold=bold, color=NAVY if bold else GRIS)
        ws.row_dimensions[r].height = 15 if bold or not t else 46
        r += 1

    # ---------------------------------------------------------- Registre
    ws = wb.create_sheet('Registre')
    cols = [('Date', 12), ('Année', 8), ('Client', 26), ('SIRET', 16), ('Effectif', 10), ('Commune', 16),
            ('Type de mission', 20), ('Domaine', 16), ('Spécialité', 22), ('Objet de l\'intervention', 34),
            ('Livrable remis', 26), ('Durée en jours', 10), ('Facturé', 12), ('Observations', 28)]
    titre(ws, 1, 'Registre des missions', span=len(cols), size=16)
    hdr(ws, 2, [c[0] for c in cols], height=32)
    for i, (_, w) in enumerate(cols, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w

    for r in range(3, NMISS + 3):
        for i in range(1, len(cols) + 1):
            c = ws.cell(row=r, column=i)
            c.border = BORD
            c.font = Font(name=F, size=10)
            c.alignment = Alignment(vertical='center', wrap_text=(i in (10, 11, 14)))
            if r % 2 == 1 and i != 2:
                c.fill = PatternFill('solid', fgColor=CREME)
        ws.cell(row=r, column=1).number_format = 'DD/MM/YYYY'
        a = ws.cell(row=r, column=2, value=f'=IF(A{r}="","",YEAR(A{r}))')
        a.number_format = '0'
        a.fill = PatternFill('solid', fgColor=BLEUC)
        a.alignment = Alignment(horizontal='center', vertical='center')
        a.font = Font(name=F, size=10, bold=True, color=NAVY)
        ws.cell(row=r, column=12).number_format = NB1
        ws.cell(row=r, column=13).number_format = EUR

    dv_type = DataValidation(type='list', allow_blank=True, showDropDown=False,
                             formula1='"Visite mensuelle,Audit d\'entrée,Analyse d\'accident,Exercice,'
                                      'Appui à distance,Réunion CSE,Diagnostic,Revue annuelle,Autre"')
    ws.add_data_validation(dv_type)
    dv_type.add(f'G3:G{NMISS + 2}')
    dv_dom = DataValidation(type='list', allow_blank=True, showDropDown=False,
                            formula1='"Technique,Organisationnel,Technique et organisationnel"')
    ws.add_data_validation(dv_dom)
    dv_dom.add(f'H3:H{NMISS + 2}')
    dv_spe = DataValidation(type='list', allow_blank=True, showDropDown=False,
                            formula1='"Sécurité au travail,Organisation du travail,'
                                     'Risques liés à l\'activité physique,Gestion de crise"')
    ws.add_data_validation(dv_spe)
    dv_spe.add(f'I3:I{NMISS + 2}')
    ws.freeze_panes = 'C3'
    ws.auto_filter.ref = f'A2:N{NMISS + 2}'

    # --------------------------------------------------------- Synthèse
    ws = wb.create_sheet('Synthèse')
    widths(ws, {'A': 16, 'B': 18, 'C': 14, 'D': 16, 'E': 56})
    titre(ws, 1, 'Synthèse annuelle', span=5, size=16)
    note(ws, 2, 'Se calcule depuis le registre. Renseignez les années en colonne A.', span=5)
    hdr(ws, 4, ['Année', 'Interventions', 'Jours', 'Facturé', 'Lecture'])
    R = 'Registre'
    for i, an in enumerate(range(2026, 2032)):
        r = 5 + i
        inp(ws, r, 1, an, '0')
        calc(ws, r, 2, f'=COUNTIF({R}!$B$3:$B${NMISS + 2},A{r})', '0')
        calc(ws, r, 3, f'=SUMIF({R}!$B$3:$B${NMISS + 2},A{r},{R}!$L$3:$L${NMISS + 2})', NB1)
        calc(ws, r, 4, f'=SUMIF({R}!$B$3:$B${NMISS + 2},A{r},{R}!$M$3:$M${NMISS + 2})', EUR)
    lbl(ws, 11, 1, 'Total sur la période')
    for col, fmt in [(2, '0'), (3, NB1), (4, EUR)]:
        c = calc(ws, 11, col, f'=SUM({get_column_letter(col)}5:{get_column_letter(col)}10)', fmt, bold=True, color=NAVY)
        c.fill = PatternFill('solid', fgColor=BLEUC)
    txt(ws, 11, 5, 'C\'est le chiffre à reprendre en tête du rapport d\'activité quinquennal.', color=GRIS)

    stitre(ws, 13, 'Répartition par spécialité', span=5)
    note(ws, 14, 'Permet de vérifier qu\'aucune spécialité du récépissé n\'est restée inexercée sur la période.', span=5)
    hdr(ws, 15, ['Spécialité', 'Interventions', 'Jours', 'Part des jours', 'Alerte'])
    spe = ['Sécurité au travail', 'Organisation du travail', 'Risques liés à l\'activité physique', 'Gestion de crise']
    for i, s in enumerate(spe):
        r = 16 + i
        txt(ws, r, 1, s, bold=True, color=NAVY)
        calc(ws, r, 2, f'=COUNTIF({R}!$I$3:$I${NMISS + 2},A{r})', '0')
        calc(ws, r, 3, f'=SUMIF({R}!$I$3:$I${NMISS + 2},A{r},{R}!$L$3:$L${NMISS + 2})', NB1)
        calc(ws, r, 4, f'=IF($C$20=0,0,C{r}/$C$20)', PCT)
        calc(ws, r, 5, f'=IF(B{r}=0,"JAMAIS EXERCÉE","OK")', None, bold=True, color=ROUGE)
    lbl(ws, 20, 1, 'Total')
    for col, fmt in [(2, '0'), (3, NB1)]:
        c = calc(ws, 20, col, f'=SUM({get_column_letter(col)}16:{get_column_letter(col)}19)', fmt, bold=True, color=NAVY)
        c.fill = PatternFill('solid', fgColor=BLEUC)

    stitre(ws, 22, 'Répartition par type de mission', span=5)
    hdr(ws, 23, ['Type', 'Interventions', 'Jours', '', ''])
    types = ['Visite mensuelle', 'Audit d\'entrée', 'Analyse d\'accident', 'Exercice',
             'Appui à distance', 'Réunion CSE', 'Diagnostic', 'Revue annuelle', 'Autre']
    for i, t in enumerate(types):
        r = 24 + i
        txt(ws, r, 1, t)
        calc(ws, r, 2, f'=COUNTIF({R}!$G$3:$G${NMISS + 2},A{r})', '0')
        calc(ws, r, 3, f'=SUMIF({R}!$G$3:$G${NMISS + 2},A{r},{R}!$L$3:$L${NMISS + 2})', NB1)

    # ------------------------------------------------- Rapport d'activité
    ws = wb.create_sheet('Rapport quinquennal')
    widths(ws, {'A': 34, 'B': 66})
    titre(ws, 1, 'Trame du rapport d\'activité sur cinq ans', span=2, size=16)
    note(ws, 2, 'Un rapport d\'activité portant sur les cinq dernières années est demandé au renouvellement de '
                'l\'enregistrement. Le contenu attendu doit être confirmé auprès de la DREETS : cette trame est une base de travail.', span=2)
    hdr(ws, 4, ['Rubrique', 'Ce qu\'on y met, et d\'où cela vient'])
    rub = [
        ('Période couverte', 'Dates du récépissé initial et du renouvellement demandé.'),
        ('Volume d\'activité', 'Nombre d\'interventions, nombre de jours, nombre d\'entreprises accompagnées. Repris de l\'onglet Synthèse.'),
        ('Répartition par domaine et spécialité', 'Tableau de l\'onglet Synthèse. Justifier toute spécialité peu ou pas exercée.'),
        ('Typologie des entreprises', 'Secteurs d\'activité, tranches d\'effectif, implantation géographique.'),
        ('Nature des missions', 'Description des interventions les plus représentatives, sans nommer les entreprises si la confidentialité s\'y oppose.'),
        ('Méthodes employées', 'Référentiels et méthodes utilisés : évaluation par unité de travail, arbre des causes, grilles d\'audit.'),
        ('Résultats obtenus', 'Effets constatés : documents uniques remis à jour, plans d\'action suivis, exercices conduits, écarts levés.'),
        ('Maintien des compétences', 'Formations suivies, journées de professionnalisation, veille réglementaire.'),
        ('Déclaration d\'intérêts', 'Actualisation, et signalement de toute situation nouvelle.'),
        ('Difficultés rencontrées', 'Rubrique souvent omise. Elle témoigne d\'une pratique réelle et non d\'un exposé de principe.'),
    ]
    for i, (a, b) in enumerate(rub):
        r = 5 + i
        lbl(ws, r, 1, a)
        txt(ws, r, 2, b, color=GRIS)
        ws.row_dimensions[r].height = 30
    note(ws, 16, 'À faire au moins six mois avant l\'échéance du récépissé. Un renouvellement demandé en retard laisse '
                 'une période sans qualification, pendant laquelle aucune mission d\'intervenant ne peut être présentée comme telle.', span=2)
    ws.row_dimensions[16].height = 34

    for s in wb.worksheets:
        s.sheet_view.showGridLines = False
    wb.save(f'{OUT}/19-Registre-des-missions.xlsx')
    print('OK  19-Registre-des-missions.xlsx')


if __name__ == '__main__':
    grille_tarifaire()
    prospection()
    registre_missions()
