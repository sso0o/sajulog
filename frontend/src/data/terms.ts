import type { SajuTerm } from "../types/saju.ts";
import { STEMS } from "./stems";
import { BRANCHES } from "./branches";
import { ELEMENTS } from "./elements";
import { GANJI } from "./ganji";

export const ALL_TERMS: SajuTerm[] = [...STEMS, ...BRANCHES, ...ELEMENTS, ...GANJI];

const TERMS_BY_ID: Record<string, SajuTerm> = Object.fromEntries(
    ALL_TERMS.map((term) => [term.id, term])
);

export function getTermById(id: string): SajuTerm | undefined {
    return TERMS_BY_ID[id];
}