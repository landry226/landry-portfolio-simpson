#!/bin/bash

echo "🍩 LANDRY.EXE - Portfolio Simpson Style 🍩"
echo "=========================================="
echo ""

# Vérifier si node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
    echo ""
fi

echo "🚀 Lancement du serveur de développement..."
echo "📍 Ouvrez votre navigateur sur: http://localhost:5173"
echo ""

npm run dev
