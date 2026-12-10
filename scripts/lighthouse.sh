#!/usr/bin/env bash
# Mobile Lighthouse (performance) for the main pages against the local production server.
# Usage: bash scripts/lighthouse.sh [outdir]
OUT=${1:-lh}; mkdir -p "$OUT"
for p in / /for-cpa-firms /for-restaurants /for-cafes /for-businesses /privacy /terms /pricing; do
  name=$(echo "$p" | tr '/' '_'); [ "$name" = "_" ] && name=_home
  npx --yes lighthouse@12 "http://localhost:3458$p" --only-categories=performance --form-factor=mobile \
    --output=json --output-path="$OUT/$name.json" --quiet --chrome-flags="--headless=new --no-sandbox" >/dev/null 2>&1
  node -e "const r=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));const a=r.audits;console.log(process.argv[2].padEnd(18),'perf',Math.round(r.categories.performance.score*100),'LCP',a['largest-contentful-paint'].displayValue,'TBT',a['total-blocking-time'].displayValue,'CLS',a['cumulative-layout-shift'].displayValue,'| LCP el:',(a['largest-contentful-paint-element']?.details?.items?.[0]?.items?.[0]?.node?.snippet||'').slice(0,70))" "$OUT/$name.json" "$p"
done
