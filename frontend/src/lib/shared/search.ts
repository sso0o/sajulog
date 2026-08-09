import type { SajuTerm, Category } from "../../types/saju";

export interface SearchOptions {
    query?: string;
    category?: Category;
}

export function filterTerms(terms: SajuTerm[], options: SearchOptions): SajuTerm[] {
    const query = options.query?.trim() ?? "";
    return terms.filter((term) => {
        if (options.category && term.category !== options.category) {
            return false;
        }
        if (query.length === 0) {
            return true;
        }
        return term.hanja.includes(query) || term.hangul.includes(query);
    });
}