#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
qa.py — Contrôle qualité systématique (CLAUDE.md §11).
Convertit chaque livrable en PDF, en produit un rendu image, et vérifie :
  - absence d'emoji et de glyphes non rendus
  - absence d'anomalie de génération (undefined, NaN, [object Object])
  - absence d'erreur de formule dans les classeurs
  - présence du pied de page charté
  - typographie française courante (doubles espaces, espaces avant ponctuation)
"""
import glob
import os
import re
import subprocess
import sys

import fitz

SRC = '/home/user/operation-bouclier/preventeur-temps-partage'
QA = '/tmp/claude-0/-home-user-operation-bouclier/5a983b24-f1e3-52a5-bad1-a3d4f03afe0a/scratchpad/qa-final'

EMOJI = re.compile('[\U0001F000-\U0001FAFF☀-➿️]')
ANOMALIE = re.compile(r'undefined|NaN|\[object Object\]|\{\{|\}\}')
FORMULE = re.compile(r'#REF!|#NAME\?|#DIV/0!|#VALUE!|#N/A|#NULL!|Err:\d+')
# Espace avant une ponctuation qui n'en prend pas en français.
PONCT = re.compile(r'\s+[,\.](?=\s|$)')
DOUBLE = re.compile(r'[A-Za-zÀ-ÿ]  +[A-Za-zÀ-ÿ]')


def convertir(chemin, sortie):
    env = dict(os.environ, HOME='/root')
    r = subprocess.run(
        ['soffice', '--headless', '--norestore', '-env:UserInstallation=file:///tmp/lo-qa',
         '--convert-to', 'pdf', '--outdir', sortie, chemin],
        capture_output=True, text=True, env=env, timeout=180)
    pdf = os.path.join(sortie, os.path.splitext(os.path.basename(chemin))[0] + '.pdf')
    return pdf if os.path.exists(pdf) else None


def main():
    os.makedirs(QA, exist_ok=True)
    fichiers = sorted(glob.glob(f'{SRC}/*.docx') + glob.glob(f'{SRC}/*.xlsx') + glob.glob(f'{SRC}/*.pptx'))
    if not fichiers:
        print('Aucun livrable trouvé.')
        return 1

    total_pages = 0
    problemes = []
    print(f'{len(fichiers)} livrables à contrôler.\n')

    for f in fichiers:
        nom = os.path.basename(f)
        pdf = convertir(f, QA)
        if not pdf:
            problemes.append((nom, 'CONVERSION IMPOSSIBLE'))
            print(f'  ECHEC   {nom}')
            continue

        d = fitz.open(pdf)
        texte = ''.join(p.get_text() for p in d)
        total_pages += d.page_count
        ecarts = []

        if EMOJI.search(texte):
            ecarts.append('emoji détecté : ' + ', '.join(sorted(set(EMOJI.findall(texte)))))
        if ANOMALIE.search(texte):
            ecarts.append('anomalie de génération : ' + ', '.join(sorted(set(ANOMALIE.findall(texte)))))
        if f.endswith('.xlsx') and FORMULE.search(texte):
            ecarts.append('erreur de formule : ' + ', '.join(sorted(set(FORMULE.findall(texte)))))
        if f.endswith('.docx') and 'ANDRAGOPS Académie ·' not in texte:
            ecarts.append('pied de page charté absent')
        for m in PONCT.findall(texte):
            ecarts.append(f'espace avant ponctuation : {m!r}')
            break
        for m in DOUBLE.findall(texte):
            ecarts.append(f'double espace : {m!r}')
            break
        # Glyphes de zone privée : signe d'une police manquante.
        prives = [c for c in set(texte) if 0xE000 <= ord(c) <= 0xF8FF]
        if prives:
            ecarts.append(f'glyphes non rendus : {prives}')

        base = os.path.splitext(nom)[0]
        for i, p in enumerate(d):
            p.get_pixmap(dpi=92).save(f'{QA}/{base}-p{i + 1:02d}.png')

        etat = 'OK     ' if not ecarts else 'ÉCART  '
        print(f'  {etat} {nom}  ({d.page_count} pages)')
        for e in ecarts:
            print(f'            - {e}')
            problemes.append((nom, e))

    print(f'\n{total_pages} pages contrôlées, rendus dans {QA}')
    if problemes:
        print(f'\n{len(problemes)} écart(s) à traiter :')
        for nom, e in problemes:
            print(f'  {nom} : {e}')
        return 1
    print('\nAucun écart détecté.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
