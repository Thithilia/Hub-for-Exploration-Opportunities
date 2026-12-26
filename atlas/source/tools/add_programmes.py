"""Add researched programmes to programmes.json (the canonical list).

Usage: python3 tools/add_programmes.py <research.json> [--replace]

<research.json> has the same shape as programmes.json ({"programmes": [...], "excluded": [...]}).
New rows are appended; a row whose id, official URL, or (first institution, name) matches an existing
row is skipped, or replaces it with --replace. Excluded entries that now have a programme are dropped.
Run `node build.cjs` afterwards: it validates every row.
"""
import json, re, sys

KEEP = ["id", "origin", "name", "url", "degree", "scope", "track", "fields", "summary", "duration", "language",
        "tuition", "deadline", "scholarships", "sites", "sources", "evidence", "status", "statusNote"]
norm_url = lambda u: re.sub(r"^https?://(www\.)?", "", u or "").rstrip("/").lower()
norm_name = lambda s: re.sub(r"[^a-z0-9]", "", (s or "").lower())
key = lambda p: (norm_name(p["sites"][0]["institution"]), norm_name(p["name"]))


def main(path, replace=False, target="programmes.json"):
    data = json.load(open(target, encoding="utf-8"))
    new = json.load(open(path, encoding="utf-8"))
    added = replaced = skipped = 0
    for p in new["programmes"]:
        p = {k: p[k] for k in KEEP if k in p and p[k] not in (None, "", [])}
        for s in p["sites"]:
            if not s.get("cityId"):
                s.pop("cityId", None)
        hit = next((i for i, q in enumerate(data["programmes"])
                    if q["id"] == p["id"] or norm_url(q["url"]) == norm_url(p["url"]) or key(q) == key(p)), None)
        if hit is None:
            data["programmes"].append(p); added += 1
        elif replace:
            data["programmes"][hit] = p; replaced += 1
        else:
            print("skip duplicate:", p["id"], "~", data["programmes"][hit]["id"]); skipped += 1
    urls = {norm_url(p["url"]) for p in data["programmes"]}
    names = {norm_name(p["name"]) for p in data["programmes"]}
    before = len(data["excluded"])
    excluded, seen = [], set()
    for x in data["excluded"] + new.get("excluded", []):
        k = norm_url(x.get("url")) or norm_name(x["name"])
        if k in seen or norm_url(x.get("url")) in urls or norm_name(x["name"]) in names:
            continue
        seen.add(k); excluded.append(x)
    data["excluded"] = excluded
    data["programmes"].sort(key=lambda p: (p["origin"] != "sheet", p["id"]))
    json.dump(data, open(target, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"added {added}, replaced {replaced}, skipped {skipped}; excluded {before} -> {len(data['excluded'])}")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--replace"]
    if len(args) != 1:
        sys.exit(__doc__)
    main(args[0], replace="--replace" in sys.argv)
