#!/bin/bash
echo "🤠 Saddling up the RDR2 Portfolio..."
npm install
echo "✦ Dependencies installed. Riding to prod..."
npm run build
echo "★ Build complete. Your frontier awaits at http://localhost:3000"
npm start
