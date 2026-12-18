import type { LocalizedText } from "@/lib/i18n";
import type { LiveModuleId } from "@/lib/progress-store";

export interface ChapterTopicModule {
  id: LiveModuleId;
  shortCode: string;
  badge: string;
  title: LocalizedText;
  summary: LocalizedText;
  basicTitle: LocalizedText;
  basicBody: LocalizedText;
  shortcutTitle: LocalizedText;
  shortcutBody: LocalizedText;
  shortcutFormulaLatex: string;
  examplePrompt: LocalizedText;
  exampleAnswer: LocalizedText;
  examTrap: LocalizedText;
}
