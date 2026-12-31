/**
 * The OpenAI models Pageloom uses. IDs and prices checked on developers.openai.com
 * on 2026-12-10.
 */
/** One model for every step, for another provider set with `OPENAI_BASE_URL`. */
const override = process.env.AI_MODEL?.trim();

export const MODELS = {
  /** First drafts: the stronger model ($2 / $10 per 1M tokens). The `strong` variant of the experiment. */
  draft: override || "gpt-6.2-sol",
  /** First drafts in the experiment's `fast` variant: the faster model. */
  draftFast: override || "gpt-6.1-terra",
  /** Chat edits: the faster model ($1 / $5 per 1M tokens). */
  edit: override || "gpt-6.1-terra",
  /** Rewriting a template for someone: the faster model too, since the design is already done. */
  fill: override || "gpt-6.1-terra",
};

/** The longest prompt we accept: enough for a pasted resume. */
export const MAX_PROMPT_LENGTH = 8000;
