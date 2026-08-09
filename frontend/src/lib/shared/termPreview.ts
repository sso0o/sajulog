// src/lib/shared/termPreview.ts
import type { SajuTerm } from "../../types/saju";

export function getPreviewText(term: SajuTerm, lookup: (id: string) => SajuTerm | undefined): string {
    if (term.category === "갑자") {
        const stem = lookup(term.related[0]);
        const branch = lookup(term.related[1]);
        return `천간 ${stem?.hangul ?? ""} + 지지 ${branch?.hangul ?? ""}`;
    }
    return term.symbol;
}