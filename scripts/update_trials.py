import json
import re
import ssl
import urllib.request
from pathlib import Path

try:
    import certifi
    SSL_CTX = ssl.create_default_context(cafile=certifi.where())
except Exception:
    SSL_CTX = ssl.create_default_context()

API_URL = "https://metaforge.app/api/arc-raiders/weekly-trials?season=6"
TARGET_JS = Path(__file__).resolve().parent.parent / "trials-correlation.js"


def fetch_season6_trials():
    req = urllib.request.Request(
        API_URL,
        headers={"User-Agent": "arcraiders-tracker-weekly-sync/1.0"}
    )
    with urllib.request.urlopen(req, timeout=20, context=SSL_CTX) as resp:
        payload = json.loads(resp.read().decode("utf-8"))

    weeks = []
    for w in payload.get("weeks", []):
        if w.get("season") != 6 or not w.get("trials"):
            continue
        weeks.append({
            "week": w["week"],
            "start": w["start"],
            "end": w["end"],
            "state": w["state"],
            "trials": [{
                "id": t.get("trial_id"),
                "name": t.get("name"),
                "type": t.get("type"),
                "multiplier": t.get("multiplier"),
                "milestones": t.get("milestones"),
                "map_names": t.get("map_names") or [],
                "image_url": t.get("image_url"),
                "guide_link": t.get("guide_link"),
            } for t in w["trials"]],
        })
    return weeks


def update_trials_js(weeks):
    content = TARGET_JS.read_text(encoding="utf-8")
    compact = json.dumps(weeks, separators=(",", ":"))
    pattern = r"const EMBEDDED_S6_TRIALS = \[.*?\];"
    replacement = f"const EMBEDDED_S6_TRIALS = {compact};"
    new_content, count = re.subn(pattern, replacement, content, count=1, flags=re.DOTALL)
    if count != 1:
        raise RuntimeError("Could not locate EMBEDDED_S6_TRIALS in trials-correlation.js")
    if new_content != content:
        TARGET_JS.write_text(new_content, encoding="utf-8")
        return True
    return False


if __name__ == "__main__":
    s6_weeks = fetch_season6_trials()
    changed = update_trials_js(s6_weeks)
    print(f"Fetched {len(s6_weeks)} Season 6 weeks; trials-correlation.js updated={changed}")
