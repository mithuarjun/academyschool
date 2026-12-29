# MyExam — BPSC TRE PGT Computer Science

An offline-first Progressive Web App (PWA) built with **React + Vite + Tailwind CSS + TypeScript** for preparing for the **BPSC TRE PGT Computer Science** exam.

## Features
- **Default Study Categories:** `BPSC`, `PW Notes`, `ALGORITHAMS STET`, `IT 402`, `IGNOU`, `Python`, and `Semesters`.
- **Starter Offline Question Bank:** 21 authentic BPSC TRE PGT CS MCQs across all 7 categories, ready to practice immediately.
- **Import & AI Generator:**
  - Upload or paste `.json` question banks with strict schema validation.
  - Upload `.pdf`/`.txt`/`.md` notes (client-side PDF extraction) or paste text, pick a category, and generate structured 4-option MCQs via the **Gemini API** (`src/services/mcqGenerator.ts`).
- **Two Quiz Modes:**
  - **Study Mode:** Instant right/wrong highlight + **"Why this answer is correct"** explanation box after every selection.
  - **Exam Mode:** Live countdown timer, flagging, navigator palette, and full answer + explanation review on submission.
- **Offline Revision & Tracking:** Local `localStorage` persistence for questions, quiz history, bookmarks, and an automatic **Mistakes Review** pool (zero login, zero ads, no cloud tracking).
- **Offline Batch Script:** `scripts/generate_mcqs_ollama.py` scans your local study folders (`BPSC/`, `PW Notes/`, `ALGORITHAMS STET/`, `e-Books (Pdf)/`, semesters, etc.), extracts PDF text, calls local **Ollama** (`gemma4:e4b`), and writes `MyExam`-ready `.json` banks.

## Quick Start

```bash
npm install
npm run dev
```

Build for offline PWA deployment:

```bash
npm run build
npm run preview
```

## Offline MCQ Generation with Ollama

```bash
pip install pypdf requests
ollama pull gemma4:e4b
python scripts/generate_mcqs_ollama.py --root "D:/Path/To/Your/Notes" --out ./output_banks
```

Then open **MyExam → Import & AI → Import JSON Bank** and upload any generated `.json` file.
