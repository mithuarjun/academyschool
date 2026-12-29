import { GoogleGenAI } from '@google/genai';
import {
  MCQ_CATEGORIES,
  type MCQCategory,
  type MCQQuestion,
} from '../types/exam';
import { parseAndValidateMCQJson } from '../utils/mcqValidator';

export interface GenerateMCQsInput {
  apiKey: string;
  model?: string;
  sourceText: string;
  category: MCQCategory;
  topic?: string;
  count: number;
}

export interface GenerateMCQsOutput {
  questions: MCQQuestion[];
  warnings: string[];
}

const MCQ_RESPONSE_SCHEMA = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      id: { type: 'string', description: 'Unique short snake_case ID' },
      category: {
        type: 'string',
        enum: [...MCQ_CATEGORIES],
        description: 'Must exactly match the requested study category',
      },
      topic: { type: 'string', description: 'Concise topic or chapter name' },
      question: { type: 'string', description: 'Clear exam-level question stem' },
      options: {
        type: 'array',
        items: { type: 'string' },
        minItems: 4,
        maxItems: 4,
        description: 'Exactly four distinct options (A, B, C, D)',
      },
      correctIndex: {
        type: 'integer',
        minimum: 0,
        maximum: 3,
        description: '0-based index of the correct option in options[]',
      },
      explanation: {
        type: 'string',
        description:
          '2-3 clear sentences explaining why the correct option is right and why key distractors are wrong.',
      },
    },
    required: [
      'id',
      'category',
      'topic',
      'question',
      'options',
      'correctIndex',
      'explanation',
    ],
  },
} as const;

export const AVAILABLE_GEMINI_MODELS = [
  { id: 'gemini-helium', label: 'Gemini Helium (Recommended Default)' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (Fastest / Low Cost)' },
  { id: 'gemini-4-neon', label: 'Gemini 4 Neon (High Intelligence)' },
  { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon (Deep Reasoning)' },
] as const;

export async function generateMCQsWithGemini({
  apiKey,
  model = 'gemini-helium',
  sourceText,
  category,
  topic,
  count,
}: GenerateMCQsInput): Promise<GenerateMCQsOutput> {
  const trimmedKey = apiKey.trim();
  if (!trimmedKey) {
    throw new Error('Please enter your Gemini API key in Settings or above before generating MCQs.');
  }

  const trimmedText = sourceText.trim();
  if (trimmedText.length < 40) {
    throw new Error('Please provide more study note text (at least a paragraph) to generate quality MCQs.');
  }

  const clampedCount = Math.max(1, Math.min(25, Math.round(count)));
  // Keep prompt payload reasonable for browser responsiveness
  const truncatedSource =
    trimmedText.length > 45000
      ? `${trimmedText.slice(0, 45000)}\n\n[Note: Text truncated at 45,000 characters for this batch.]`
      : trimmedText;

  const topicInstruction = topic?.trim()
    ? `Use "${topic.trim()}" as the topic label (or a specific sub-topic inside it).`
    : 'Infer a concise, accurate chapter or topic name from the source text.';

  const prompt = `You are a senior BPSC (Bihar Public Service Commission) examiner setting multiple-choice questions for the **BPSC TRE PGT Computer Science (Class 11–12)** exam.

Generate exactly ${clampedCount} authentic BPSC TRE PGT CS exam-pattern 4-option MCQs strictly based on the study material below.

BPSC Exam Question Style (FOLLOW STRICTLY):
- Mix conceptual questions, numerical/time-complexity problems, SQL/algorithm/code-output tracing, "Which of the following is NOT true?", and assertion/application-based questions — NOT trivial definitions.
- Include realistic, exam-grade distractors targeting common student misconceptions (e.g., off-by-one, Big-O confusion, DDL vs DML, 2NF vs 3NF vs BCNF, TCP vs UDP, mutable vs immutable).
- Keep language crisp, formal, and unambiguous (exact style of BPSC TRE 1.0 / 2.0 / 3.0 Computer Science papers).

Schema Rules:
1. Every question MUST have category set to "${category}".
2. ${topicInstruction}
3. Make IDs unique (e.g., "${category.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${Date.now().toString(36)}_1", etc.).
4. Provide exactly 4 plausible, distinct options (A, B, C, D).
5. Ensure correctIndex is an integer from 0 to 3 matching the exact right option.
6. Write a crisp 2-3 sentence explanation stating why the correct answer is right AND why the key distractors are wrong.
7. Output ONLY the JSON array matching the requested schema.

--- STUDY MATERIAL START ---
${truncatedSource}
--- STUDY MATERIAL END ---`;

  const ai = new GoogleGenAI({ apiKey: trimmedKey });

  const interaction = await ai.interactions.create({
    model,
    input: prompt,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: MCQ_RESPONSE_SCHEMA,
    },
  });

  const rawText = interaction.output_text;
  if (!rawText) {
    throw new Error('Gemini returned an empty response. Please try again with a different excerpt.');
  }

  const result = parseAndValidateMCQJson(rawText);
  if (result.questions.length === 0) {
    throw new Error(`Generated output failed validation:\n${result.errors.join('\n')}`);
  }

  // Ensure every generated question has a collision-free ID and matches the chosen category
  const stamp = Date.now().toString(36);
  const normalized = result.questions.map((q, idx) => ({
    ...q,
    id: `${q.id || 'mcq'}_${stamp}_${idx + 1}`,
    category,
  }));

  return {
    questions: normalized,
    warnings: result.errors,
  };
}
