// src/lib/shared/study.ts
import type { SajuTerm } from "../../types/saju";

export type LearnedScope = "all" | "learned" | "unlearned";

export function filterByLearned(terms: SajuTerm[], learnedIds: string[], scope: LearnedScope): SajuTerm[] {
    if (scope === "all") return terms;
    const learnedSet = new Set(learnedIds);
    return terms.filter((term) => learnedSet.has(term.id) === (scope === "learned"));
}

function shuffle<T>(items: T[]): T[] {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

export function selectStudyCards(terms: SajuTerm[], count: number): SajuTerm[] {
    const finalCount = Math.min(Math.max(count, 0), terms.length);
    return shuffle(terms).slice(0, finalCount);
}