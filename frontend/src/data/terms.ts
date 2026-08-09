import type { SajuTerm } from "../types/saju.ts";
import { ELEMENTS } from "./elements";
import { STEMS } from "./stems";
import { BRANCHES } from "./branches";
import { GANJI } from "./ganji";

export const ALL_TERMS: SajuTerm[] = [...ELEMENTS, ...STEMS, ...BRANCHES, ...GANJI];

const TERMS_BY_ID: Record<string, SajuTerm> = Object.fromEntries(
    ALL_TERMS.map((term) => [term.id, term])
);

export function getTermById(id: string): SajuTerm | undefined {
    return TERMS_BY_ID[id];
}