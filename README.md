# Tipping Inflation Compounding Math

**Question:** Why does raising a meal by 25% AND bumping tip presets from 15% to 22% hike the tip dollar amount by 83%?

> Multiplicative interaction (1 + menu_infl) × (new_tip / old_tip) showing why tip dollars outpace food inflation so steeply.

Part of the open-calculation Tier 3 series (`#365`, `Strange money & economic traps`). Parent scaffold: `MoneyAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/tipping-inflation-menu-price-illusion/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Assumes pre-tax tipping; post-tax POS prompts add another ~1–2 pp.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
