import json
import sys
from pathlib import Path

# extract_titles.py — из JSON-выгрузки Backloggd делает txt с уникальными названиями игр.
# Синтаксис:  python extract_titles.py <input.json> [output.txt]
# Если output не указан, создаст <имя_входа>_titles.txt рядом с входным файлом.
# Дубликаты убираются с сохранением порядка.

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)

    src = Path(sys.argv[1])
    if not src.exists():
        print(f"Файл не найден: {src}")
        sys.exit(1)

    out = Path(sys.argv[2]) if len(sys.argv) > 2 else src.with_name(src.stem + "_titles.txt")

    with open(src, "r", encoding="utf-8") as f:
        data = json.load(f)

    titles = list(dict.fromkeys(item["title"] for item in data))

    with open(out, "w", encoding="utf-8") as f:
        f.write("\n".join(titles))

    print(f"Готово: {len(titles)} уникальных названий (всего записей: {len(data)})")
    print(f"Сохранено: {out}")

if __name__ == "__main__":
    main()
