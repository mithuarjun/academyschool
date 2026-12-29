#!/usr/bin/env python3
"""
Academy School — Automated Drive PDF -> BPSC-Pattern MCQ Generator (Gemini API)
================================================================================
Runs anywhere WITHOUT a PC: GitHub Actions (daily cron), Google Colab on your phone,
or locally.

Reads PDFs from a local folder (or downloads public/shared Drive files via gdown / gdrive),
extracts text using pypdf, calls the current `google-genai` SDK (`gemini-helium`) with
strict structured JSON output matching the Academy School schema, and appends new MCQs
into `src/data/dailySyncedQuestions.json`.

Setup:
  pip install google-genai pypdf gdown

Usage (Colab / PC / GitHub Actions):
  export GEMINI_API_KEY="your_key"
  python scripts/drive_to_mcqs_gemini.py --folder-url "https://drive.google.com/drive/folders/1RoXVcjJyI68m-hOyiHUIDU0YKr1BxcA4" --category "BPSC" --limit 2
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sys
from pathlib import Path
from typing import Any

try:
    from pypdf import PdfReader
except ImportError:
    sys.exit("Install pypdf: pip install pypdf")

try:
    from google import genai
except ImportError:
    sys.exit("Install google-genai: pip install google-genai")

REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_JSON = REPO_ROOT / "src" / "data" / "dailySyncedQuestions.json"
STATE_FILE = Path(__file__).resolve().parent / ".gemini_sync_state.json"

VALID_CATEGORIES = [
    "BPSC",
    "GK GS",
    "PW Notes",
    "ALGORITHAMS STET",
    "IT 402",
    "IGNOU",
    "Python",
    "Semesters",
]

MCQ_SCHEMA: dict[str, Any] = {
    "type": "array",
    "items": {
        "type": "object",
        "properties": {
            "id": {"type": "string"},
            "category": {"type": "string", "enum": VALID_CATEGORIES},
            "topic": {"type": "string"},
            "question": {"type": "string"},
            "options": {
                "type": "array",
                "items": {"type": "string"},
                "minItems": 4,
                "maxItems": 4,
            },
            "correctIndex": {"type": "integer", "minimum": 0, "maximum": 3},
            "explanation": {"type": "string"},
        },
        "required": [
            "id",
            "category",
            "topic",
            "question",
            "options",
            "correctIndex",
            "explanation",
        ],
    },
}


def load_json_list(path: Path) -> list[Any]:
    if path.exists():
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            if isinstance(data, list):
                return data
        except Exception:
            pass
    return []


def extract_pdf_chunks(pdf_path: Path, chunk_size: int = 12000, max_chunks: int = 10) -> list[str]:
    reader = PdfReader(str(pdf_path))
    parts: list[str] = []
    for page in reader.pages:
        txt = (page.extract_text() or "").strip()
        if txt:
            parts.append(txt)
    full = re.sub(r"\s+", " ", " ".join(parts)).strip()
    if len(full) < 200:
        return []
    chunks = [full[i : i + chunk_size] for i in range(0, len(full), chunk_size)]
    return [c for c in chunks[:max_chunks] if len(c) >= 200]


def infer_category(name: str, fallback: str) -> str:
    lower = name.lower()
    if any(k in lower for k in ["python", "lutz"]):
        return "Python"
    if any(k in lower for k in ["algo", "stet"]):
        return "ALGORITHAMS STET"
    if any(k in lower for k in ["sanchit", "pw", "ugc"]):
        return "PW Notes"
    if "it 402" in lower or "it402" in lower or "class-ix" in lower or "class 10 it" in lower:
        return "IT 402"
    if "ignou" in lower or "mcs-" in lower or "mcsl-" in lower:
        return "Semesters"
    if any(k in lower for k in ["polity", "history", "geography", "science", "maths", "reasoning", "gk"]):
        return "GK GS"
    return fallback if fallback in VALID_CATEGORIES else "BPSC"


def generate_mcqs(
    client: genai.Client,
    model: str,
    text: str,
    category: str,
    topic: str,
    count: int,
) -> list[dict[str, Any]]:
    bilingual_note = (
        "Write question, options, and explanation in BOTH English and Hindi (हिंदी)."
        if category == "GK GS"
        else "Write crisp English with exam-grade distractors."
    )
    prompt = f"""You are a senior examiner setting BPSC TRE PGT Computer Science / RPSC Computer Instructor MCQs.
Generate exactly {count} high-yield 4-option MCQs strictly from the study text below.
Category MUST be "{category}". Topic: "{topic}".
{bilingual_note}
Explain why the correct answer is right and why key distractors are wrong in 2-3 clear sentences.

STUDY MATERIAL:
{text}
"""
    interaction = client.interactions.create(
        model=model,
        input=prompt,
        response_format={
            "type": "text",
            "mime_type": "application/json",
            "schema": MCQ_SCHEMA,
        },
    )
    raw = (interaction.output_text or "").strip()
    if not raw:
        return []
    parsed = json.loads(raw)
    if not isinstance(parsed, list):
        return []

    valid: list[dict[str, Any]] = []
    for item in parsed:
        if not isinstance(item, dict):
            continue
        opts = item.get("options")
        idx = item.get("correctIndex")
        q = str(item.get("question", "")).strip()
        exp = str(item.get("explanation", "")).strip()
        if not q or not exp or not isinstance(opts, list) or len(opts) != 4:
            continue
        if not isinstance(idx, int) or isinstance(idx, bool) or not (0 <= idx <= 3):
            continue
        digest = hashlib.sha1(q.encode("utf-8")).hexdigest()[:10]
        valid.append(
            {
                "id": f"auto_{digest}",
                "category": category,
                "topic": str(item.get("topic", topic)).strip() or topic,
                "question": q,
                "options": [str(o).strip() for o in opts],
                "correctIndex": idx,
                "explanation": exp,
            }
        )
    return valid


def download_folder_with_gdown(folder_url: str, target_dir: Path) -> list[Path]:
    try:
        import gdown
    except ImportError:
        sys.exit("Install gdown to download Drive folders: pip install gdown")
    target_dir.mkdir(parents=True, exist_ok=True)
    gdown.download_folder(url=folder_url, output=str(target_dir), quiet=False, remaining_ok=True)
    return sorted(target_dir.rglob("*.pdf"))


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate Academy School MCQs from Drive PDFs via Gemini API")
    parser.add_argument("--folder-url", default="", help="Public/shared Google Drive folder URL")
    parser.add_argument("--local-dir", default="", help="Local directory containing PDFs")
    parser.add_argument("--category", default="BPSC", choices=VALID_CATEGORIES)
    parser.add_argument("--model", default="gemini-helium")
    parser.add_argument("--count", type=int, default=20, help="MCQs per PDF chunk")
    parser.add_argument("--max-chunks", type=int, default=5, help="Max chunks per PDF (e.g. 5 chunks x 20 = 100 MCQs/PDF)")
    parser.add_argument("--limit", type=int, default=3, help="Max new PDFs per daily run")
    args = parser.parse_args()

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        sys.exit("Missing GEMINI_API_KEY environment variable.")

    tmp_dir = Path(__file__).resolve().parent / ".gemini_drive_tmp"
    if args.local_dir:
        pdfs = sorted(Path(args.local_dir).rglob("*.pdf"))
    elif args.folder_url:
        pdfs = download_folder_with_gdown(args.folder_url, tmp_dir)
    else:
        sys.exit("Provide either --folder-url or --local-dir.")

    processed = set(str(x) for x in load_json_list(STATE_FILE))
    existing = load_json_list(OUT_JSON)
    existing_ids = {str(q.get("id", "")) for q in existing if isinstance(q, dict)}

    unread = [p for p in pdfs if p.name not in processed][: max(1, args.limit)]
    if not unread:
        print("All PDFs already processed!")
        return

    client = genai.Client(api_key=api_key)
    added = 0

    for pdf_path in unread:
        print(f"Processing: {pdf_path.name}")
        chunks = extract_pdf_chunks(pdf_path, max_chunks=max(1, args.max_chunks))
        if not chunks:
            print("  ! Skipping (too little selectable text).")
            continue
        cat = infer_category(pdf_path.name, args.category)
        topic = pdf_path.stem.replace("_", " ").replace("-", " ").strip()
        pdf_added = 0
        for ci, chunk in enumerate(chunks, start=1):
            try:
                mcqs = generate_mcqs(client, args.model, chunk, cat, topic, args.count)
                new_items = [m for m in mcqs if m["id"] not in existing_ids]
                for m in new_items:
                    existing_ids.add(m["id"])
                existing.extend(new_items)
                added += len(new_items)
                pdf_added += len(new_items)
                print(f"  Chunk {ci}/{len(chunks)}: +{len(new_items)} MCQs [{cat}]")
            except Exception as exc:
                print(f"  ! Chunk {ci}/{len(chunks)} error: {exc}")
        if pdf_added > 0:
            processed.add(pdf_path.name)

    OUT_JSON.write_text(json.dumps(existing, indent=2, ensure_ascii=False), encoding="utf-8")
    STATE_FILE.write_text(json.dumps(sorted(processed), indent=2), encoding="utf-8")
    print(f"\nDone! Added {added} new MCQs -> {OUT_JSON} (progress: {len(existing)} / 10,000 synced)")


if __name__ == "__main__":
    main()
