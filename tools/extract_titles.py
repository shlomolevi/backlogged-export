import json
import sys
from pathlib import Path

# extract_titles.py — turns a Backloggd JSON export into a txt list of unique game titles.
# Usage:  python extract_titles.py <input.json> [output.txt]
# If output is omitted, creates <input-stem>_titles.txt next to the input file.
# Duplicates are removed while preserving the original order.

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)

    src = Path(sys.argv[1])
    if not src.exists():
        print(f"File not found: {src}")
        sys.exit(1)

    out = Path(sys.argv[2]) if len(sys.argv) > 2 else src.with_name(src.stem + "_titles.txt")

    with open(src, "r", encoding="utf-8") as f:
        data = json.load(f)

    titles = list(dict.fromkeys(item["title"] for item in data))

    with open(out, "w", encoding="utf-8") as f:
        f.write("\n".join(titles))

    print(f"Done: {len(titles)} unique titles ({len(data)} records total)")
    print(f"Saved: {out}")

if __name__ == "__main__":
    main()
