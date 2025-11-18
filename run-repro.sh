#!/bin/bash
set -e

echo "Reproducing tsgo panic..."
echo ""
npm i
npx tsgo --noEmit --project tsconfig.json

