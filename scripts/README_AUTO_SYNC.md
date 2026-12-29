# Automated Drive PDF → Academy School MCQ Pipeline (Zero PC Needed)

You have **two** clean Python scripts ready in `scripts/`:

## 1. Run Automatically Every Day on GitHub Actions (Mobile-Only!)
1. Open your repo on your phone browser: `https://github.com/mithuarjun/academyschool`
2. Go to **Settings → Secrets and variables → Actions → New repository secret**
   - Name: `GEMINI_API_KEY`
   - Value: your Gemini API key *(stays securely on GitHub — never inside your phone app!)*
3. Ensure the target Google Drive folder is set to **"Anyone with the link can view"**.
4. Open the **Actions** tab → **Daily Drive PDF to MCQ Sync** → tap **Run workflow** (it also runs automatically every day at **6:00 AM IST**).
5. New BPSC-pattern MCQs are automatically validated and committed to `src/data/dailySyncedQuestions.json` (which **Academy School** automatically loads on every build).

## 2. Or Run on Your PC / Google Colab with Ollama (Free, Local)
```bash
pip install pypdf requests
ollama pull gemma4:e4b
python scripts/daily_drive_sync.py --limit 2
```
