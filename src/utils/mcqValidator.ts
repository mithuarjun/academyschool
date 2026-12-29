import {
  MCQ_CATEGORIES,
  type MCQCategory,
  type MCQQuestion,
  type ValidationResult,
} from '../types/exam';

const VALID_CATEGORY_SET = new Set<string>(MCQ_CATEGORIES);

function normalizeCategory(raw: unknown): MCQCategory | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (VALID_CATEGORY_SET.has(trimmed)) {
    return trimmed as MCQCategory;
  }
  // Friendly case-insensitive match
  const lower = trimmed.toLowerCase();
  const found = MCQ_CATEGORIES.find((cat) => cat.toLowerCase() === lower);
  return found ?? null;
}

export function validateMCQQuestion(item: unknown, index: number): {
  question: MCQQuestion | null;
  errors: string[];
} {
  const errors: string[] = [];
  const prefix = `Item #${index + 1}`;

  if (typeof item !== 'object' || item === null || Array.isArray(item)) {
    return { question: null, errors: [`${prefix}: Must be a JSON object.`] };
  }

  const obj = item as Record<string, unknown>;

  if (typeof obj.id !== 'string' || obj.id.trim().length === 0) {
    errors.push(`${prefix}: "id" must be a non-empty string.`);
  }

  const category = normalizeCategory(obj.category);
  if (!category) {
    errors.push(
      `${prefix}: "category" must be one of ${MCQ_CATEGORIES.join(' | ')}. Received ${JSON.stringify(obj.category)}.`
    );
  }

  if (typeof obj.topic !== 'string' || obj.topic.trim().length === 0) {
    errors.push(`${prefix}: "topic" must be a non-empty string.`);
  }

  if (typeof obj.question !== 'string' || obj.question.trim().length === 0) {
    errors.push(`${prefix}: "question" must be a non-empty string.`);
  }

  if (!Array.isArray(obj.options) || obj.options.length !== 4) {
    errors.push(`${prefix}: "options" must be an array of exactly 4 strings.`);
  } else {
    const hasInvalidOpt = obj.options.some(
      (opt) => typeof opt !== 'string' || opt.trim().length === 0
    );
    if (hasInvalidOpt) {
      errors.push(`${prefix}: All 4 "options" entries must be non-empty strings.`);
    }
  }

  if (
    typeof obj.correctIndex !== 'number' ||
    !Number.isInteger(obj.correctIndex) ||
    obj.correctIndex < 0 ||
    obj.correctIndex > 3
  ) {
    errors.push(`${prefix}: "correctIndex" must be an integer between 0 and 3.`);
  }

  if (typeof obj.explanation !== 'string' || obj.explanation.trim().length === 0) {
    errors.push(`${prefix}: "explanation" must be a non-empty string.`);
  }

  if (errors.length > 0 || !category) {
    return { question: null, errors };
  }

  const opts = obj.options as string[];
  return {
    question: {
      id: (obj.id as string).trim(),
      category,
      topic: (obj.topic as string).trim(),
      question: (obj.question as string).trim(),
      options: [opts[0].trim(), opts[1].trim(), opts[2].trim(), opts[3].trim()],
      correctIndex: obj.correctIndex as 0 | 1 | 2 | 3,
      explanation: (obj.explanation as string).trim(),
    },
    errors: [],
  };
}

export function validateMCQArray(data: unknown): ValidationResult {
  if (!Array.isArray(data)) {
    return {
      valid: false,
      questions: [],
      errors: ['Root JSON value must be an array of MCQ objects ([ ... ]).'],
    };
  }

  if (data.length === 0) {
    return {
      valid: false,
      questions: [],
      errors: ['JSON array is empty. Include at least one MCQ object.'],
    };
  }

  const questions: MCQQuestion[] = [];
  const errors: string[] = [];
  const seenIds = new Set<string>();

  data.forEach((item, index) => {
    const result = validateMCQQuestion(item, index);
    if (result.errors.length > 0) {
      errors.push(...result.errors);
      return;
    }
    if (result.question) {
      let id = result.question.id;
      if (seenIds.has(id)) {
        errors.push(`Item #${index + 1}: Duplicate id "${id}" found inside the same batch.`);
        id = `${id}_${index + 1}`;
      }
      seenIds.add(id);
      questions.push({ ...result.question, id });
    }
  });

  return {
    valid: errors.length === 0,
    questions,
    errors,
  };
}

export function parseAndValidateMCQJson(rawText: string): ValidationResult {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  if (!cleaned) {
    return {
      valid: false,
      questions: [],
      errors: ['Input is empty. Provide a JSON array of MCQ questions.'],
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    return {
      valid: false,
      questions: [],
      errors: [
        `Invalid JSON syntax: ${err instanceof Error ? err.message : 'Unable to parse JSON.'}`,
      ],
    };
  }

  return validateMCQArray(parsed);
}
