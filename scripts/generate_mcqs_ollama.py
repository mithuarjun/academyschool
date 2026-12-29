#!/usr/bin/env python3
"""
MyExam Offline MCQ Generator using Local Ollama
================================================
Scans your local BPSC TRE PGT Computer Science study folder structure:
  - BPSC/
  - PW Notes/
  - ALGORITHAMS STET/
  - IT 402/
  - IGNOU/
  - e-Books (Pdf)/   (automatically tags Learning_Python* as "Python")
  - First Semester/ .. Fifth Semester/

Extracts text from PDF/TXT/MD files, sends chunks to a local Ollama model
(default: gemma4:e4b), validates every MCQ strictly against the MyExam JSON
schema, and writes ready-to-import .json files.

Usage:
  pip install pypdf requests
  ollama pull gemma4:e4b
  python scripts/generate_mcqs_ollama.py --root "D:/MyStudyNotes" --out ./output_banks
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path
from typing import Any

try:
    import requests
except ImportError:
    sys.exit("Missing dependency: requests. Install with: pip install requests")

try:
    from pypdf import PdfReader
except ImportError:
    PdfReader = None  # type: ignore[assignment]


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

SUPPORTED_EXTENSIONS = {".pdf", ".txt", ".md"}


def infer_category(file_path: Path, root: Path) -> str:
    """Map a file path to one of the 7 MyExam source categories."""
    rel = str(file_path.relative_to(root)).lower()
    name = file_path.name.lower()

    if "python" in name or "mark lutz" in name:
        return "Python"
    if "gk gs" in rel or any(s in rel for s in ["geography", "history", "polity", "reasoning", "science", "maths"]):
        return "GK GS"
    if "algoritham" in rel or "algorithm" in rel or "stet" in rel:
        return "ALGORITHAMS STET"
    if "pw notes" in rel or "physics wallah" in rel:
        return "PW Notes"
    if "it 402" in rel or "it402" in rel:
        return "IT 402"
    if "ignou" in rel:
        return "IGNOU"
    if any(
        sem in rel
        for sem in [
            "first semester",
            "second semester",
            "third semester",
            "fourth semester",
            "fifth semester",
            "semester",
        ]
    ):
        return "Semesters"
    return "BPSC"


def extract_text(file_path: Path) -> str:
    """Extract plain text from .pdf, .txt, or .md files."""
    ext = file_path.suffix.lower()
    if ext in {".txt", ".md"}:
        return file_path.read_text(encoding="utf-8", errors="ignore").strip()

    if ext == ".pdf":
        if PdfReader is None:
            raise RuntimeError(
                f"Cannot read PDF '{file_path.name}': pypdf is not installed. "
                "Run: pip install pypdf"
            )
        reader = PdfReader(str(file_path))
        pages: list[str] = []
        for page in reader.pages:
            text = (page.extract_text() or "").strip()
            if text:
                pages.append(text)
        return "\n\n".join(pages)

    return ""


def chunk_text(text: str, chunk_size: int = 3500, max_chunks: int = 10) -> list[str]:
    """Split extracted text into clean character chunks for local LLM prompts."""
    cleaned = re.sub(r"\s+", " ", text).strip()
    if len(cleaned) < 120:
        return []
    chunks = [
        cleaned[i : i + chunk_size] for i in range(0, len(cleaned), chunk_size)
    ]
    return [c for c in chunks[:max_chunks] if len(c) >= 120]


def call_ollama(
    prompt: str,
    model: str,
    ollama_url: str,
    timeout: int = 180,
) -> str:
    """Send a generation request to local Ollama with JSON output formatting."""
    endpoint = f"{ollama_url.rstrip('/')}/api/generate"
    payload = {
        "model": model,
        "prompt": prompt,
        "stream": False,
        "format": "json",
        "options": {
            "temperature": 0.3,
        },
    }
    resp = requests.post(endpoint, json=payload, timeout=timeout)
    resp.raise_for_status()
    data = resp.json()
    return str(data.get("response", "")).strip()


def validate_question(item: Any, fallback_category: str, fallback_topic: str, seed: str) -> dict[str, Any] | None:
    """Validate and normalize one MCQ object against the strict MyExam schema."""
    if not isinstance(item, dict):
        return None

    question = str(item.get("question", "")).strip()
    explanation = str(item.get("explanation", "")).strip()
    options = item.get("options")
    correct_index = item.get("correctIndex")

    if not question or not explanation:
        return None
    if not isinstance(options, list) or len(options) != 4:
        return None

    clean_options = [str(opt).strip() for opt in options]
    if any(not opt for opt in clean_options):
        return None

    if not isinstance(correct_index, int) or isinstance(correct_index, bool) or not (0 <= correct_index <= 3):
        return None

    raw_cat = str(item.get("category", "")).strip()
    category = raw_cat if raw_cat in VALID_CATEGORIES else fallback_category
    topic = str(item.get("topic", "")).strip() or fallback_topic

    digest = hashlib.sha1(f"{seed}|{question}".encode("utf-8")).hexdigest()[:10]
    raw_id = str(item.get("id", "")).strip()
    qid = raw_id if raw_id else f"{category.lower().replace(' ', '_')}_{digest}"

    return {
        "id": f"{qid}_{digest}",
        "category": category,
        "topic": topic,
        "question": question,
        "options": clean_options,
        "correctIndex": correct_index,
        "explanation": explanation,
    }


def parse_ollama_mcqs(raw: str, category: str, topic: str, seed: str) -> list[dict[str, Any]]:
    """Parse JSON returned by Ollama (accepts either a top-level list or {'questions': [...]})."""
    cleaned = re.sub(r"^```(?:json)?\s*", "", raw.strip(), flags=re.IGNORECASE)
    cleaned = re.sub(r"\s*```$", "", cleaned).strip()

    try:
        parsed = json.loads(cleaned)
    except json.JSONDecodeError:
        return []

    if isinstance(parsed, dict):
        items = parsed.get("questions") or parsed.get("mcqs") or parsed.get("items") or []
    elif isinstance(parsed, list):
        items = parsed
    else:
        return []

    validated: list[dict[str, Any]] = []
    for item in items:
        q = validate_question(item, category, topic, seed)
        if q is not None:
            validated.append(q)
    return validated


def build_prompt(chunk: str, category: str, topic: str, count: int) -> str:
    return f"""You are a senior BPSC (Bihar Public Service Commission) examiner creating **BPSC TRE PGT Computer Science (Class 11–12)** MCQs.
Generate exactly {count} authentic BPSC exam-pattern 4-option MCQs based ONLY on the study notes below.

BPSC Exam Style:
- Mix conceptual, numerical/Big-O, code/SQL output tracing, "Which of the following is NOT true?", and real-world scenario questions (matching BPSC TRE 1.0/2.0/3.0 CS papers).
- Use strong, plausible distractors targeting common student mistakes.

Return strictly a JSON object with a single key "questions" whose value is an array matching this exact schema:
{{
  "questions": [
    {{
      "id": "unique_short_id",
      "category": "{category}",
      "topic": "{topic}",
      "question": "Clear exam-level question text?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "2-3 clear sentences explaining why the correct option is right and why key distractors are wrong."
    }}
  ]
}}

Rules:
- category MUST be exactly "{category}".
- options MUST contain exactly 4 distinct strings.
- correctIndex MUST be an integer from 0 to 3.
- Output ONLY valid JSON.

STUDY NOTES:
{chunk}
"""


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Generate MyExam-ready MCQ JSON banks locally using Ollama."
    )
    parser.add_argument(
        "--root",
        type=Path,
        required=True,
        help="Path to your root study notes folder (containing BPSC/, PW Notes/, etc.)",
    )
    parser.add_argument(
        "--out",
        type=Path,
        default=Path("./output_banks"),
        help="Directory where MyExam JSON files will be written (default: ./output_banks)",
    )
    parser.add_argument(
        "--model",
        type=str,
        default="gemma4:e4b",
        help="Ollama model name (default: gemma4:e4b)",
    )
    parser.add_argument(
        "--ollama-url",
        type=str,
        default="http://localhost:11434",
        help="Local Ollama server URL (default: http://localhost:11434)",
    )
    parser.add_argument(
        "--questions-per-chunk",
        type=int,
        default=5,
        help="Number of MCQs to request per text chunk (default: 5)",
    )
    parser.add_argument(
        "--chunk-size",
        type=int,
        default=3500,
        help="Character length of each text chunk (default: 3500)",
    )
    parser.add_argument(
        "--max-chunks",
        type=int,
        default=6,
        help="Maximum number of chunks to process per file (default: 6)",
    )
    args = parser.parse_args()

    root: Path = args.root.expanduser().resolve()
    out_dir: Path = args.out.expanduser().resolve()

    if not root.exists() or not root.is_dir():
        sys.exit(f"Error: Root folder does not exist or is not a directory: {root}")

    out_dir.mkdir(parents=True, exist_ok=True)

    files = sorted(
        p for p in root.rglob("*") if p.is_file() and p.suffix.lower() in SUPPORTED_EXTENSIONS
    )
    if not files:
        sys.exit(f"No PDF/TXT/MD files found under: {root}")

    print(f"Found {len(files)} study files under {root}")
    print(f"Using Ollama model '{args.model}' at {args.ollama_url}\n")

    all_questions: list[dict[str, Any]] = []
    by_category: dict[str, list[dict[str, Any]]] = {cat: [] for cat in VALID_CATEGORIES}

    for file_path in files:
        category = infer_category(file_path, root)
        topic = file_path.stem.replace("_", " ").replace("-", " ").strip()
        print(f"Processing [{category}] {file_path.name} ...")

        try:
            text = extract_text(file_path)
        except Exception as exc:
            print(f"  ! Skipping (read error): {exc}")
            continue

        chunks = chunk_text(text, chunk_size=args.chunk_size, max_chunks=args.max_chunks)
        if not chunks:
            print("  ! Skipping (not enough extractable text).")
            continue

        file_mcqs: list[dict[str, Any]] = []
        for idx, chunk in enumerate(chunks, start=1):
            prompt = build_prompt(chunk, category, topic, args.questions_per_chunk)
            try:
                raw_response = call_ollama(prompt, args.model, args.ollama_url)
                mcqs = parse_ollama_mcqs(raw_response, category, topic, f"{file_path.name}_{idx}")
                print(f"  Chunk {idx}/{len(chunks)}: {len(mcqs)} valid MCQs")
                file_mcqs.extend(mcqs)
            except Exception as exc:
                print(f"  ! Chunk {idx}/{len(chunks)} failed: {exc}")

        if file_mcqs:
            by_category[category].extend(file_mcqs)
            all_questions.extend(file_mcqs)

    # Write per-category JSON banks
    for category, qs in by_category.items():
        if not qs:
            continue
        slug = re.sub(r"[^a-z0-9]+", "_", category.lower()).strip("_")
        out_file = out_dir / f"myexam_{slug}.json"
        out_file.write_text(json.dumps(qs, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"Wrote {len(qs):3d} MCQs -> {out_file}")

    # Write combined JSON bank
    if all_questions:
        combined_path = out_dir / "myexam_all_combined.json"
        combined_path.write_text(
            json.dumps(all_questions, indent=2, ensure_ascii=False),
            encoding="utf-8",
        )
        print(f"\nDone! Total {len(all_questions)} validated MCQs -> {combined_path}")
    else:
        print("\nNo valid MCQs were generated. Verify Ollama is running and the model is pulled.")


if __name__ == "__main__":
    main()
