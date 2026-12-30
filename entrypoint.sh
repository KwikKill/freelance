#!/bin/sh
set -e

npm install
npm run generate

# dist is the folder served by Caddy: only replaced once the build has succeeded
mkdir -p dist
rm -rf dist/*
cp -r .output/public/. dist/
