"use client";

import { BookCover } from "@/components/books/BookCover";
import { AppShell } from "@/components/shell/AppShell";
import { isChapterFree, isProUser } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { SPARDHA_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";

export default function ExamNotesLandingPage() {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const { isAdmin } = useAuth();
  const proActive = isProUser(stage) || isAdmin;

  const ankganit = SPARDHA_BOOKS.find((b) => b.id === "ankganit");
  const buddhimatta = SPARDHA_BOOKS.find((b) => b.id === "buddhimatta");

  const ankTotal = ankganit?.chapters.length ?? 0;
  const ankFree = ankganit?.chapters.filter((ch) => isChapterFree(ch.id)).length ?? 0;
  const budTotal = buddhimatta?.chapters.length ?? 0;
  const budFree = buddhimatta?.chapters.filter((ch) => isChapterFree(ch.id)).length ?? 0;

  return (
    <AppShell
      backHref="/home"
      title={t({
        mr: "पुस्तक ४: शॉर्टकट सूत्रे",
        semi: "Book 4: Formula Book",
        en: "Book 4: Formula Book",
      })}
    >
      <div className="space-y-4 p-3.5 pb-8 sm:p-4">
        <div className="space-y-1">
          <h1 className="text-xl font-extrabold tracking-[-0.02em] text-ink">
            {t({
              mr: "१-पान शॉर्टकट सूत्र व ट्रिक पुस्तिका",
              semi: "1-Page Formula & Exam Shortcut Book",
              en: "1-Page Formula & Shortcut Book",
            })}
          </h1>
          <p className="text-xs leading-relaxed text-ink-muted">
            {t({
              mr: "अंकगणित किंवा बुद्धिमत्ता विभाग निवडा — १-पान सूत्रे, १५-सेकंद ट्रिक्स व सामान्य चुका.",
              semi: "Pick Ankganit or Buddhimatta for 1-page formula sheets & mistake traps.",
              en: "Choose Arithmetic or Reasoning for 1-page formula cheat sheets & exam shortcuts.",
            })}
          </p>
        </div>

        <div className="space-y-3.5">
          <BookCover
            variant="detailed"
            href="/books/notes/ankganit"
            coverImageSrc="/covers/notes-cover.webp"
            coverImageAlt={t({
              mr: "अंकगणित शॉर्टकट सूत्र पुस्तिका",
              semi: "Ankganit Shortcut Formula Book",
              en: "Arithmetic Shortcut Formula Book",
            })}
            volumeBadge={t({ mr: "भाग १", semi: "Part I", en: "Part I" })}
            statusBadge={
              proActive
                ? t({
                    mr: `सर्व ${ankTotal} अनलॉक`,
                    semi: `All ${ankTotal} Unlocked`,
                    en: `All ${ankTotal} Unlocked`,
                  })
                : t({
                    mr: `${ankFree} पान मोफत`,
                    semi: `${ankFree} Sheet Free`,
                    en: `${ankFree} Sheet Free`,
                  })
            }
            title={t({
              mr: "अंकगणित शॉर्टकट व सूत्र पुस्तिका",
              semi: "Ankganit 1-Page Formula Sheets",
              en: "Arithmetic 1-Page Formula Sheets",
            })}
            subtitle={t({
              mr: "विभाज्यतेच्या कसोट्या, VBODMAS, शेकडेवारी, नफा-तोटा, व्याज व काळ-काम सूत्रे",
              semi: "Divisibility tests, VBODMAS, Percentage, Profit-Loss, Interest & Time-Work tricks",
              en: "Divisibility rules, VBODMAS, Percentage, Profit & Loss, Interest & Time-Work shortcuts",
            })}
            metaText={t({
              mr: `भाग १ • ${ankTotal} सूत्र पाने`,
              semi: `Part I • ${ankTotal} Formula Sheets`,
              en: `Part I • ${ankTotal} Formula Sheets`,
            })}
            ctaLabel={t({
              mr: "भाग १ सूत्रे उघडा",
              semi: "Open Part I Sheets",
              en: "Open Arithmetic Sheets",
            })}
            theme="cobalt"
          />

          <BookCover
            variant="detailed"
            href="/books/notes/buddhimatta"
            coverImageSrc="/covers/buddhimatta-cover.webp"
            coverImageAlt={t({
              mr: "बुद्धिमत्ता शॉर्टकट सूत्र पुस्तिका",
              semi: "Buddhimatta Shortcut Formula Book",
              en: "Reasoning Shortcut Formula Book",
            })}
            volumeBadge={t({ mr: "भाग २", semi: "Part II", en: "Part II" })}
            statusBadge={
              proActive
                ? t({
                    mr: `सर्व ${budTotal} अनलॉक`,
                    semi: `All ${budTotal} Unlocked`,
                    en: `All ${budTotal} Unlocked`,
                  })
                : t({
                    mr: `${budFree} पान मोफत`,
                    semi: `${budFree} Sheet Free`,
                    en: `${budFree} Sheet Free`,
                  })
            }
            title={t({
              mr: "बुद्धिमत्ता शॉर्टकट व 3D नियम पुस्तिका",
              semi: "Buddhimatta 1-Page Trick Sheets",
              en: "Reasoning 1-Page Shortcut Sheets",
            })}
            subtitle={t({
              mr: "मानक/सामान्य फासा नियम, रंगीत घन कापणे (n-2)³, घड्याळ कोन सूत्र व आकृत्या मोजणे",
              semi: "Standard/General Dice rules, Painted Cube cuts (n-2)³, Clock angle & Triangle counting",
              en: "Standard vs General Dice rules, Painted Cube (n-2)³ cuts, Clock angles & Figure counting",
            })}
            metaText={t({
              mr: `भाग २ • ${budTotal} सूत्र पाने`,
              semi: `Part II • ${budTotal} Formula Sheets`,
              en: `Part II • ${budTotal} Formula Sheets`,
            })}
            ctaLabel={t({
              mr: "भाग २ सूत्रे उघडा",
              semi: "Open Part II Sheets",
              en: "Open Reasoning Sheets",
            })}
            theme="emerald"
          />
        </div>
      </div>
    </AppShell>
  );
}
