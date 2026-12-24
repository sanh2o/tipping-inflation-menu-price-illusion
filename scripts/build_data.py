#!/usr/bin/env python3
"""Generate web/data/study.json for tipping-inflation-menu-price-illusion."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "tip-infl-v1",
  "regimes": [
    {
      "id": "jp_0",
      "label": "No-tip baseline (0% tip, 10% tax)",
      "infl": 0,
      "tip": 0,
      "tax": 10
    },
    {
      "id": "us_2015",
      "label": "2015 US norm (15% tip, 8% tax)",
      "infl": 0,
      "tip": 15,
      "tax": 8
    },
    {
      "id": "infl_only",
      "label": "2026 +25% menu, 15% tip held",
      "infl": 25,
      "tip": 15,
      "tax": 8
    },
    {
      "id": "double",
      "label": "2026 +25% menu + 22% POS preset",
      "infl": 25,
      "tip": 22,
      "tax": 8
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
