"""Summarize historical challenge files without printing questions or predictions."""
import csv
import sys
import json
import subprocess
from collections import Counter
from pathlib import Path


def load(relative, schema):
    with (Path(sys.argv[1]) / relative).open(encoding="utf-8-sig", newline="") as f:
        rows = csv.DictReader(f)
        if rows.fieldnames != schema.split():
            raise ValueError(f"Unexpected schema in {relative}")
        result = list(rows)
    if not result or any(None in r or not all(r.values()) for r in result):
        raise ValueError(f"Empty or malformed data in {relative}")
    ids = {r["ID"] for r in result}
    if len(ids) != len(result):
        raise ValueError(f"Repeated IDs in {relative}")
    return result, ids


questions, expected = load("data/Test.csv", "ID input subset")
print(Counter(r["subset"] for r in questions))
print("Unique questions", len({r["input"] for r in questions}))
overlap = [
    ("sw" if r["subset"] == "Swa_Ken" else "en", r["input"])
    for r in questions
    if r["subset"].startswith(("Eng_", "Swa_"))
]
subprocess.run(
    ["node", "tests/coverage.js"], input=json.dumps(overlap).encode(), check=True
)
for path in ("data/SampleSubmission.csv", "submissions/submission_v2_mt5small_antirep.csv"):
    answers, ids = load(path, "ID TargetRLF1 TargetR1F1 TargetLLM")
    if ids != expected:
        raise ValueError(f"Unmatched identifiers in {path}")
    print(path, len(ids), "aligned identifiers")
