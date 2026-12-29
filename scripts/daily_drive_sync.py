#!/usr/bin/env python3
"""
Academy School — Automated Day-by-Day Google Drive PDF -> MCQ Sync
==================================================================
Downloads unread PDFs from your Google Drive study folder using the `gdrive` CLI,
extracts text with `pypdf`, generates BPSC-pattern MCQs via local Ollama (`gemma4:e4b`),
and appends them directly into `src/data/dailySyncedQuestions.json`.

Then rebuild + reinstall your APK (`npm run build && npx cap copy android`) and your
phone gets fresh day-by-day study material with ZERO API key inside the app!

Usage (run daily manually or via Windows Task Scheduler):
  pip install pypdf requests
  ollama pull gemma4:e4b
  python scripts/daily_drive_sync.py --folder-id 1pctFiaRy96RcBePgyyA57tAjq55e6nEm --limit 2
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path
from typing import Any

# Reuse the existing validator & Ollama helpers
SCRIPT_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPT_DIR))
import generate_mcqs_ollama as gen  # noqa: E402

REPO_ROOT = SCRIPT_DIR.parent
STATE_FILE = SCRIPT_DIR / ".drive_sync_state.json"
TEMP_DIR = SCRIPT_DIR / ".drive_sync_tmp"
OUT_JSON = REPO_ROOT / "src" / "data" / "dailySyncedQuestions.json"


def load_state() -> set[str]:
    if STATE_FILE.exists():
        try:
            data = json.loads(STATE_FILE.read_text(encoding="utf-8"))
            if isinstance(data, list):
                return set(str(x) for x in data)
        except Exception:
            pass
    return set()


def save_state(processed_ids: set[str]) -> None:
    STATE_FILE.write_text(json.dumps(sorted(processed_ids), indent=2), encoding="utf-8")


def list_drive_files(folder_id: str, max_items: int = 100) -> list[dict[str, Any]]:
    proc = subprocess.run(
        ["gdrive", "readonly", "ls", folder_id, "--max", str(max_items), "--json"],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"gdrive ls failed for {folder_id}: {proc.stderr.strip()}")
    return json.loads(proc.stdout or "[]")


def download_drive_file(file_id: str, out_path: Path) -> None:
    proc = subprocess.run(
        ["gdrive", "readonly", "download", file_id, "--out", str(out_path)],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"gdrive download failed for {file_id}: {proc.stderr.strip()}")


def collect_pdfs(root_folder_id: str, max_depth: int = 3) -> list[tuple[str, str, str]]:
    """Return list of (file_id, file_name, path_hint) tuples for PDFs."""
    results: list[tuple[str, str, str]] = []
    queue: list[tuple[str, str, int]] = [(root_folder_id, "", 0)]
    while queue:
        fid, prefix, depth = queue.pop(0)
        try:
            items = list_drive_files(fid, max_items=50)
        except Exception as exc:
            print(f"  ! Skipping folder {prefix or fid}: {exc}")
            continue
        for item in items:
            mime = item.get("mimeType", "")
            name = item.get("name", "file")
            item_id = item.get("id", "")
            full_hint = f"{prefix}/{name}".strip("/")
            if mime == "application/vnd.google-apps.folder" and depth < max_depth:
                queue.append((item_id, full_hint, depth + 1))
            elif mime == "application/pdf" or name.lower().endswith(".pdf"):
                results.append((item_id, name, full_hint))
    return results


def main() -> None:
    parser = argparse.ArgumentParser(description="Daily Google Drive PDF -> Academy School MCQ sync")
    parser.add_argument("--folder-id", default="1pctFiaRy96RcBePgyyA57tAjq55e6nEm")
    parser.add_argument("--limit", type=int, default=2, help="Max new PDFs to process per day")
    parser.add_argument("--model", default="gemma4:e4b")
    parser.add_argument("--ollama-url", default="http://localhost:11434")
    parser.add_argument("--questions-per-chunk", type=int, default=5)
    parser.add_argument("--max-chunks", type=int, default=4)
    args = parser.parse_args()

    processed = load_state()
    existing_questions: list[dict[str, Any]] = []
    if OUT_JSON.exists():
        try:
            loaded = json.loads(OUT_JSON.read_text(encoding="utf-8"))
            if isinstance(loaded, list):
                existing_questions = loaded
        except Exception:
            existing_questions = []

    print(f"Scanning Google Drive folder {args.folder_id} ...")
    pdfs = collect_pdfs(args.folder_id)
    unread = [p for p in pdfs if p[0] not in processed]
    print(f"Found {len(pdfs)} PDFs total, {len(unread)} not yet processed.")

    batch = unread[: max(1, args.limit)]
    if not batch:
        print("All Drive PDFs are already synced!")
        return

    TEMP_DIR.mkdir(parents=True, exist_ok=True)
    added_total = 0

    for file_id, file_name, hint in batch:
        local_pdf = TEMP_DIR / f"{file_id}.pdf"
        print(f"\nDownloading: {hint}")
        try:
            download_drive_file(file_id, local_pdf)
            text = gen.extract_text(local_pdf)
            category = gen.infer_category(Path(hint), Path("."))
            topic = Path(file_name).stem.replace("_", " ").replace("-", " ").strip()
            chunks = gen.chunk_text(text, chunk_size=3500, max_chunks=args.max_chunks)
            file_mcqs: list[dict[str, Any]] = []

            for idx, chunk in enumerate(chunks, start=1):
                prompt = gen.build_prompt(chunk, category, topic, args.questions_per_chunk)
                raw = gen.call_ollama(prompt, args.model, args.ollama_url)
                mcqs = gen.parse_ollama_mcqs(raw, category, topic, f"{file_id}_{idx}")
                print(f"  Chunk {idx}/{len(chunks)}: {len(mcqs)} MCQs")
                file_mcqs.extend(mcqs)

            if file_mcqs:
                existing_questions.extend(file_mcqs)
                added_total += len(file_mcqs)
                processed.add(file_id)
        except Exception as exc:
            print(f"  ! Failed on {file_name}: {exc}")
        finally:
            if local_pdf.exists():
                local_pdf.unlink()

    OUT_JSON.write_text(json.dumps(existing_questions, indent=2, ensure_ascii=False), encoding="utf-8")
    save_state(processed)
    print(f"\nSync complete! Added {added_total} new MCQs -> {OUT_JSON}")
    print("Run: npm run build && npx cap copy android  (to push new questions to phone)")


if __name__ == "__main__":
    main()
