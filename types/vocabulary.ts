export type Level = 'basic' | 'intermediate' | 'advanced';

/** Single word entry; matches 600-words.json item shape (level may be on item from JSON). */
export interface WordItem {
  id?: number;
  level?: Level;
  word: string;
  bangla: string[];
  synonyms?: string[];
  example_basic: string;
  example_basic_bn?: string;
  example_intermediate: string;
  example_intermediate_bn?: string;
  example_advanced: string;
  example_advanced_bn?: string;
}

export interface WordWithLevel extends WordItem {
  level: Level;
}
