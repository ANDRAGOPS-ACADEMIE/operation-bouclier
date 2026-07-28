#!/usr/bin/env bash
# Régénère les treize livrables du projet « Préventeur à temps partagé ».
set -euo pipefail
cd "$(dirname "$0")"

echo "--- Volet 1 : dossier d'enregistrement IPRP"
node build-volet1.js
echo "--- Volet 2 : trame d'appel DREETS"
node build-volet2.js
echo "--- Volet 3 : offre et contrat"
node build-volet3a.js
echo "--- Volet 3 : audit d'entrée et formation"
node build-volet3b.js
echo "--- Volet 3 : classeurs"
python3 build_xlsx.py
echo "--- Volet 3 : argumentaire dirigeant"
node build-pptx.js
echo "--- Volet 5 : annexes et pièces complémentaires"
node build-volet5.js
echo "--- Volet 4 : note de vérification"
node build-volet4.js
echo
echo "Terminé. Contrôle qualité : python3 qa.py"
